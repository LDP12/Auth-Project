using System.Security.Claims;
using AuthProject.Api.Contracts.Auth;
using AuthProject.Api.Entities;
using AuthProject.Api.Extensions;
using AuthProject.Api.Middleware;
using AuthProject.Api.Contracts.Auth;
using AuthProject.Api.Data;
using AuthProject.Api.Entities;
using AuthProject.Api.Extensions;
using AuthProject.Api.Mapping;
using AuthProject.Api.Middleware;
using AuthProject.Api.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddApplicationServices(builder.Configuration);

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("Frontend");
app.UseAuthentication();
app.UseAuthorization();

await app.ApplyDatabaseMigrationsAsync();

app.MapGet("/health", () => Results.Ok(new { status = "Healthy" }));

app.MapPost("/api/auth/register", async (
    [FromBody] RegisterRequest request,
    ApplicationDbContext dbContext,
    IPasswordHasher passwordHasher,
    ITokenService tokenService) =>
{
    if (string.IsNullOrWhiteSpace(request.FirstName) ||
        string.IsNullOrWhiteSpace(request.LastName) ||
        string.IsNullOrWhiteSpace(request.Email) ||
        string.IsNullOrWhiteSpace(request.Password))
    {
        return Results.BadRequest(new { message = "All fields are required." });
    }

    var normalizedEmail = request.Email.Trim().ToLowerInvariant();

    var emailExists = await dbContext.Users.AnyAsync(x => x.Email == normalizedEmail);
    if (emailExists)
    {
        return Results.Conflict(new { message = "A user with this email already exists." });
    }

    var user = new User
    {
        Id = Guid.NewGuid(),
        FirstName = request.FirstName.Trim(),
        LastName = request.LastName.Trim(),
        Email = normalizedEmail,
        PasswordHash = passwordHasher.Hash(request.Password)
    };

    dbContext.Users.Add(user);
    await dbContext.SaveChangesAsync();

    var token = tokenService.Generate(user);
    return Results.Created($"/api/users/{user.Id}", new AuthResponse(token, user.ToResponse()));
});

app.MapPost("/api/auth/login", async (
    [FromBody] LoginRequest request,
    ApplicationDbContext dbContext,
    IPasswordHasher passwordHasher,
    ITokenService tokenService) =>
{
    var normalizedEmail = request.Email.Trim().ToLowerInvariant();

    var user = await dbContext.Users.SingleOrDefaultAsync(x => x.Email == normalizedEmail);
    if (user is null || !passwordHasher.Verify(request.Password, user.PasswordHash))
    {
        return Results.Unauthorized();
    }

    var token = tokenService.Generate(user);
    return Results.Ok(new AuthResponse(token, user.ToResponse()));
});

app.MapGet("/api/users/me", async (
    ClaimsPrincipal claimsPrincipal,
    ApplicationDbContext dbContext) =>
{
    var subjectClaim = claimsPrincipal.FindFirstValue(ClaimTypes.NameIdentifier)
                       ?? claimsPrincipal.FindFirstValue("sub")
                       ?? claimsPrincipal.FindFirstValue(System.IdentityModel.Tokens.Jwt.JwtRegisteredClaimNames.Sub);

    if (!Guid.TryParse(subjectClaim, out var userId))
    {
        return Results.Unauthorized();
    }

    var user = await dbContext.Users.AsNoTracking().SingleOrDefaultAsync(x => x.Id == userId);
    return user is null ? Results.NotFound() : Results.Ok(user.ToResponse());
}).RequireAuthorization();

app.Run();

public partial class Program;
