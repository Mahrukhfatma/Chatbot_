import './Msg.css'
function Msg({text,sender}) {
  return (
    <div className={`msg ${sender}`}>
      {text}
    </div>
  )
}

export default Msg
