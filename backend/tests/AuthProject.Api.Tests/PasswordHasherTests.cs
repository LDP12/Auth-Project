using AuthProject.Api.Services;
using FluentAssertions;
using Xunit;

namespace AuthProject.Api.Tests;

public sealed class PasswordHasherTests
{
    private readonly BcryptPasswordHasher _passwordHasher = new();

    [Fact]
    public void Hash_ShouldReturnDifferentValueFromPassword()
    {
        const string password = "Password123!";

        var hash = _passwordHasher.Hash(password);

        hash.Should().NotBeNullOrWhiteSpace();
        hash.Should().NotBe(password);
    }

    [Fact]
    public void Verify_ShouldReturnTrue_ForMatchingPassword()
    {
        const string password = "Password123!";
        var hash = _passwordHasher.Hash(password);

        var result = _passwordHasher.Verify(password, hash);

        result.Should().BeTrue();
    }

    [Fact]
    public void Verify_ShouldReturnFalse_ForIncorrectPassword()
    {
        var hash = _passwordHasher.Hash("Password123!");

        var result = _passwordHasher.Verify("WrongPassword!", hash);

        result.Should().BeFalse();
    }
}
