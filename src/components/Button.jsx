export default function Button({Action, onButtonClick}){
    return(
        <button 
        className="p-3 bg-blue-950 text-white m-2 rounded-2xl cursor-pointer hover:bg-amber-50 hover:text-black active:scale-96" 
        onClick={onButtonClick}
        >{Action}
        </button>
    )
}