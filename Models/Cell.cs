using CommunityToolkit.Mvvm.ComponentModel;

namespace TN_Minesweeper.Models;

/// <summary>
/// Represents a single cell on the Minesweeper board.
/// Uses CommunityToolkit.Mvvm source generators for property change notifications.
/// </summary>
public partial class Cell : ObservableObject
{
    [ObservableProperty]
    private int _row;

    [ObservableProperty]
    private int _col;

    [ObservableProperty]
    private bool _isMine;

    [ObservableProperty]
    private bool _isRevealed;

    [ObservableProperty]
    private bool _isFlagged;

    [ObservableProperty]
    private bool _isQuestion;

    [ObservableProperty]
    private int _adjacentMines;

    [ObservableProperty]
    private bool _isExploded;

    [ObservableProperty]
    private bool _isWrongFlag;
}
