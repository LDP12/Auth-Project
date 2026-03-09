using AuthProject.Api.Entities;

namespace AuthProject.Api.Services;

public interface ITokenService
{
    string Generate(User user);
}
