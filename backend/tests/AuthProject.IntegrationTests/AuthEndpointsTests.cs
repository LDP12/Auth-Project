using System.Net;
using System.Net.Http.Headers;
using System.Net.Http.Json;
using AuthProject.Api.Contracts.Auth;
using AuthProject.IntegrationTests;
using FluentAssertions;
using Xunit;

namespace AuthProject.IntegrationTests;

public sealed class AuthEndpointsTests : IClassFixture<TestWebApplicationFactory>
{
    private readonly HttpClient _client;

    public AuthEndpointsTests(TestWebApplicationFactory factory)
    {
        _client = factory.CreateClient();
    }

    [Fact]
    public async Task Register_Then_Login_Then_GetMe_ShouldSucceed()
    {
        var registerRequest = new RegisterRequest("Luke", "Tester", "luke@example.com", "Password123!");

        var registerResponse = await _client.PostAsJsonAsync("/api/auth/register", registerRequest);
        registerResponse.StatusCode.Should().Be(HttpStatusCode.Created);

        var registerBody = await registerResponse.Content.ReadFromJsonAsync<AuthResponse>();
        registerBody.Should().NotBeNull();
        registerBody!.Token.Should().NotBeNullOrWhiteSpace();

        var loginResponse = await _client.PostAsJsonAsync("/api/auth/login", new LoginRequest(registerRequest.Email, registerRequest.Password));
        loginResponse.StatusCode.Should().Be(HttpStatusCode.OK);

        var loginBody = await loginResponse.Content.ReadFromJsonAsync<AuthResponse>();
        loginBody.Should().NotBeNull();

        _client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", loginBody!.Token);

        var meResponse = await _client.GetAsync("/api/users/me");
        meResponse.StatusCode.Should().Be(HttpStatusCode.OK);

        var meBody = await meResponse.Content.ReadFromJsonAsync<UserResponse>();
        meBody.Should().NotBeNull();
        meBody!.Email.Should().Be("luke@example.com");
        meBody.FirstName.Should().Be("Luke");
        meBody.LastName.Should().Be("Tester");
    }

    [Fact]
    public async Task GetMe_WithoutToken_ShouldReturnUnauthorized()
    {
        var response = await _client.GetAsync("/api/users/me");
        response.StatusCode.Should().Be(HttpStatusCode.Unauthorized);
    }
}
