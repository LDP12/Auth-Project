using AuthProject.Api.Contracts.Auth;
using AuthProject.Api.Contracts.Auth;
using AuthProject.Api.Entities;

namespace AuthProject.Api.Mapping;

public static class UserMappings
{
    public static UserResponse ToResponse(this User user) => new(user.Id, user.FirstName, user.LastName, user.Email);
}
