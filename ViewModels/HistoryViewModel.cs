using System.Collections.ObjectModel;
using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;
using Microsoft.Data.SqlClient;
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

    public string[] Difficulties { get; } = ["Beginner", "Intermediate", "Expert"];

    public ObservableCollection<GameHistory> PersonalHistory { get; } = [];
    public ObservableCollection<LeaderboardEntry> Leaderboard { get; } = [];

    [ObservableProperty]
    private string _selectedDifficulty = "Beginner";

    [ObservableProperty]
    private bool _isLoading;

    [ObservableProperty]
    private string _errorMessage = string.Empty;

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
        ErrorMessage = string.Empty;
        IsLoading = true;
        try
        {
            var historyTask = _databaseService.GetHistoryByUserAsync(_currentUser.UserId);
            var leaderboardTask = _databaseService.GetLeaderboardAsync(SelectedDifficulty, 10);
            await Task.WhenAll(historyTask, leaderboardTask);

            PersonalHistory.Clear();
            foreach (var item in historyTask.Result)
            {
                PersonalHistory.Add(item);
            }

            PopulateLeaderboard(leaderboardTask.Result);
        }
        catch (SqlException)
        {
            ErrorMessage = "Unable to connect to SQL Server. Please check your database connection and try again.";
        }
        catch (Exception ex)
        {
            ErrorMessage = $"Failed to load history: {ex.Message}";
        }
        finally
        {
            IsLoading = false;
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
