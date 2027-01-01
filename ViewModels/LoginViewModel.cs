using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;
using Microsoft.Data.SqlClient;
using TN_Minesweeper.Models;
using TN_Minesweeper.Services;

namespace TN_Minesweeper.ViewModels;

/// <summary>
/// Handles player username validation and automatic user lookup/creation in SQL Server.
/// </summary>
public partial class LoginViewModel : ObservableObject
{
    private readonly DatabaseService _databaseService;
    private readonly Action<User> _onLoginSucceeded;

    [ObservableProperty]
    private string _username = string.Empty;

    [ObservableProperty]
    private string _errorMessage = string.Empty;

    [ObservableProperty]
    [NotifyCanExecuteChangedFor(nameof(LoginCommand))]
    private bool _isBusy;

    public LoginViewModel(DatabaseService databaseService, Action<User> onLoginSucceeded)
    {
        _databaseService = databaseService;
        _onLoginSucceeded = onLoginSucceeded;
    }

    private bool CanLogin() => !IsBusy;

    [RelayCommand(CanExecute = nameof(CanLogin))]
    private async Task LoginAsync()
    {
        ErrorMessage = string.Empty;
        var trimmed = Username.Trim();

        if (string.IsNullOrWhiteSpace(trimmed))
        {
            ErrorMessage = "Please enter a username.";
            return;
        }

        if (trimmed.Length > 50)
        {
            ErrorMessage = "Username cannot exceed 50 characters.";
            return;
        }

        IsBusy = true;
        try
        {
            var user = await _databaseService.GetOrCreateUserAsync(trimmed);
            _onLoginSucceeded(user);
        }
        catch (SqlException)
        {
            ErrorMessage = "Unable to connect to SQL Server. Please check your database connection and try again.";
        }
        catch (Exception ex)
        {
            ErrorMessage = $"Login failed: {ex.Message}";
        }
        finally
        {
            IsBusy = false;
        }
    }
}
