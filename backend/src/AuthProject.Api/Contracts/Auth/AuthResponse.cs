namespace AuthProject.Api.Contracts.Auth;

public sealed record AuthResponse(string Token, UserResponse User);
