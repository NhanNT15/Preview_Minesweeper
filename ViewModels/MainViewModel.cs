using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;
using TN_Minesweeper.Models;
using TN_Minesweeper.Services;

namespace TN_Minesweeper.ViewModels;

/// <summary>
/// Root ViewModel hosting CurrentViewModel, CurrentUser, and top-level screen navigation.
/// </summary>
public partial class MainViewModel : ObservableObject
{
    private readonly DatabaseService _databaseService;
    private readonly SettingsService _settingsService;
    private readonly AudioService _audioService;
    private readonly NavigationService _navigationService;

    [ObservableProperty]
    private ObservableObject? _currentViewModel;

    [ObservableProperty]
    [NotifyPropertyChangedFor(nameof(IsLoggedIn))]
    private User? _currentUser;

    [ObservableProperty]
    private string _statusMessage = string.Empty;

    public bool IsLoggedIn => CurrentUser is not null;

    public MainViewModel() : this(new DatabaseService(), new SettingsService())
    {
    }

    public MainViewModel(DatabaseService databaseService, SettingsService settingsService)
    {
        _databaseService = databaseService;
        _settingsService = settingsService;
        _audioService = new AudioService(settingsService);
        _navigationService = new NavigationService(vm => CurrentViewModel = vm);

        ShowLogin();
    }

    public void OnLoginSucceeded(User user)
    {
        CurrentUser = user;
        StatusMessage = string.Empty;
        NavigateToGame();
    }

    [RelayCommand]
    public void NavigateToGame()
    {
        if (CurrentUser is null)
        {
            ShowLogin();
            return;
        }

        StatusMessage = string.Empty;
        _navigationService.NavigateTo(new GameViewModel(_databaseService, _settingsService, CurrentUser));
    }

    [RelayCommand]
    public void NavigateToHistory()
    {
        if (CurrentUser is null)
        {
            ShowLogin();
            return;
        }

        StatusMessage = string.Empty;
        _audioService.PlayLobbyBgm();
        _navigationService.NavigateTo(new HistoryViewModel(_databaseService, CurrentUser));
    }

    [RelayCommand]
    public void NavigateToSettings()
    {
        StatusMessage = string.Empty;
        _audioService.PlayLobbyBgm();
        _navigationService.NavigateTo(new SettingsViewModel(_settingsService));
    }

    [RelayCommand]
    public void Logout()
    {
        CurrentUser = null;
        StatusMessage = string.Empty;
        ShowLogin();
    }

    private void ShowLogin()
    {
        _navigationService.NavigateTo(new LoginViewModel(_databaseService, OnLoginSucceeded));
    }
}
