using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;
using Microsoft.Data.SqlClient;
using System.Collections.ObjectModel;
using TN_Minesweeper.Models;
using TN_Minesweeper.Services;

namespace TN_Minesweeper.ViewModels;

public record LeaderboardEntry(int Rank, string Username, int ElapsedSeconds, DateTime PlayedAt);

/// <summary>
/// Loads the current player's match history and the Top 10 leaderboard filtered by difficulty.
/// </summary>
public partial class HistoryViewModel : ObservableObject
{
    private readonly DatabaseService _databaseService;
    private readonly User _currentUser;
    private CancellationTokenSource? _statusCts;

    public string[] Difficulties { get; } = ["Beginner", "Intermediate", "Expert"];

    public ObservableCollection<GameHistory> PersonalHistory { get; } = [];
    public ObservableCollection<LeaderboardEntry> Leaderboard { get; } = [];

    [ObservableProperty]
    private string _selectedDifficulty = "Beginner";

    [ObservableProperty]
    private bool _isLoading;

    [ObservableProperty]
    private string _errorMessage = string.Empty;

    [ObservableProperty]
    private string _statusMessage = string.Empty;

    [ObservableProperty]
    private bool _isStatusSuccess;

    public HistoryViewModel(DatabaseService databaseService, User currentUser)
    {
        _databaseService = databaseService;
        _currentUser = currentUser;
        _ = RefreshAsync();
    }

    partial void OnSelectedDifficultyChanged(string value)
    {
        _ = LoadLeaderboardAsync();
    }

    [RelayCommand]
    private async Task RefreshAsync()
    {
        CancelPendingStatusClear();
        ErrorMessage = string.Empty;
        IsStatusSuccess = false;
        StatusMessage = "Loading...";
        IsLoading = true;
        PersonalHistory.Clear();
        Leaderboard.Clear();
        try
        {
            var historyTask = _databaseService.GetHistoryByUserAsync(_currentUser.UserId);
            var leaderboardTask = _databaseService.GetLeaderboardAsync(SelectedDifficulty, 10);
            await Task.WhenAll(historyTask, leaderboardTask, Task.Delay(750));

            IsLoading = false;
            IsStatusSuccess = true;
            StatusMessage = "Load successfully !!!";
            _ = ClearStatusAfterDelayAsync();

            foreach (var item in historyTask.Result)
            {
                PersonalHistory.Add(item);
            }

            PopulateLeaderboard(leaderboardTask.Result);
        }
        catch (SqlException)
        {
            CancelPendingStatusClear();
            IsStatusSuccess = false;
            StatusMessage = string.Empty;
            ErrorMessage = "Unable to connect to SQL Server. Please check your database connection and try again.";
        }
        catch (Exception ex)
        {
            CancelPendingStatusClear();
            IsStatusSuccess = false;
            StatusMessage = string.Empty;
            ErrorMessage = $"Failed to load history: {ex.Message}";
        }
        finally
        {
            IsLoading = false;
        }
    }

    private void CancelPendingStatusClear()
    {
        _statusCts?.Cancel();
        _statusCts?.Dispose();
        _statusCts = null;
    }

    private async Task ClearStatusAfterDelayAsync()
    {
        var cts = new CancellationTokenSource();
        _statusCts = cts;
        try
        {
            await Task.Delay(3000, cts.Token);
            StatusMessage = string.Empty;
            IsStatusSuccess = false;
        }
        catch (OperationCanceledException)
        {
            // Superseded by a newer status message.
        }
    }

    private async Task LoadLeaderboardAsync()
    {
        ErrorMessage = string.Empty;
        IsLoading = true;
        try
        {
            var entries = await _databaseService.GetLeaderboardAsync(SelectedDifficulty, 10);
            PopulateLeaderboard(entries);
        }
        catch (SqlException)
        {
            ErrorMessage = "Unable to connect to SQL Server. Please check your database connection and try again.";
        }
        catch (Exception ex)
        {
            ErrorMessage = $"Failed to load leaderboard: {ex.Message}";
        }
        finally
        {
            IsLoading = false;
        }
    }

    private void PopulateLeaderboard(List<GameHistory> entries)
    {
        Leaderboard.Clear();
        for (var i = 0; i < entries.Count; i++)
        {
            var e = entries[i];
            Leaderboard.Add(new LeaderboardEntry(i + 1, e.Username, e.ElapsedSeconds, e.PlayedAt));
        }
    }
}
