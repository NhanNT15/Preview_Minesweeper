using CommunityToolkit.Mvvm.ComponentModel;

namespace TN_Minesweeper.Services;

/// <summary>
/// Manages ViewModel-first navigation by updating the active ViewModel via callback.
/// </summary>
public class NavigationService
{
    private readonly Action<ObservableObject> _setCurrentViewModel;

    public NavigationService(Action<ObservableObject> setCurrentViewModel)
    {
        _setCurrentViewModel = setCurrentViewModel ?? throw new ArgumentNullException(nameof(setCurrentViewModel));
    }

    public void NavigateTo(ObservableObject viewModel)
    {
        ArgumentNullException.ThrowIfNull(viewModel);
        _setCurrentViewModel(viewModel);
    }
}
