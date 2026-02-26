export function ChatToggle({ isInputOnTop, setIsInputOnTop }) {
    function toggleInputPosition() {
        setIsInputOnTop(!isInputOnTop)
    }

    return (
        <button
            className="bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800 transition-colors"
            onClick={toggleInputPosition}>
            {isInputOnTop ? "Move Input Down" : "Move Input Up"}
        </button>
    )
}
