document.addEventListener('DOMContentLoaded', () => {
    const timetableCells = document.querySelectorAll('td[contenteditable="true"]');
    const clearButton = document.getElementById('clear-button');

    // --- 1. Load Data from localStorage ---
    const loadTimetableData = () => {
        timetableCells.forEach(cell => {
            const savedValue = localStorage.getItem(cell.id);
            if (savedValue !== null) {
                cell.textContent = savedValue;
            }
        });
        console.log("Timetable data loaded from localStorage.");
    };

    // --- 2. Save Data to localStorage on Edit ---
    const saveData = (cellId, content) => {
        localStorage.setItem(cellId, content);
    };

    timetableCells.forEach(cell => {
        // 'blur' event fires when the user clicks away from the cell
        cell.addEventListener('blur', () => {
            saveData(cell.id, cell.textContent);
        });
    });

    // --- 3. Clear Data Functionality ---
    const clearTimetable = () => {
        const confirmation = confirm("Are you sure you want to clear the entire timetable? This action cannot be undone.");
        if (confirmation) {
            timetableCells.forEach(cell => {
                localStorage.removeItem(cell.id);
            });
            console.log("All timetable data has been cleared.");
            window.location.reload(); // Reload the page to show the original state
        }
    };

    clearButton.addEventListener('click', clearTimetable);

    // --- 4. Register Service Worker for Offline Access ---
    const registerServiceWorker = async () => {
        if ('serviceWorker' in navigator) {
            try {
                await navigator.serviceWorker.register('sw.js');
                console.log('Service Worker registered successfully.');
            } catch (error) {
                console.error('Service Worker registration failed:', error);
            }
        }
    };

    // Initial calls
    loadTimetableData();
    registerServiceWorker();
});