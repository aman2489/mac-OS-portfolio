import "./dock.scss"

const Dock = ({ windowState, setWindowState }) => {
  return (
    <footer className="dock">
        <div
        onClick={() => {setWindowState(prev => ({...prev, github: !prev.github}))}}
         className="icon github"><img src="/doc-icons/github.svg" alt="" /></div>
        
        <div 
        onClick={() => {setWindowState(prev => ({...prev, note: !prev.note}))}}
        className="icon note"><img src="/doc-icons/note.svg" alt="" /></div>
        
        <div 
        onClick={() => {setWindowState(prev => ({...prev, resume: !prev.resume}))}}
        className="icon pdf"><img src="/doc-icons/pdf.svg" alt="" /></div>
        
        <div
        onClick={() => {window.open("http://calendar.google.com/", "_blank")}} 
        className="icon calender"><img src="/doc-icons/calender.svg" alt="" /></div>
        
        <div 
        onClick={() => {setWindowState(prev => ({...prev, spotify: !prev.spotify}))}}
        className="icon spotify"><img src="/doc-icons/spotify.svg" alt="" /></div>
        
        <div 
        onClick={() => {window.open("mailto:aman1100vishnoi@gmail.com", "_blank")}}
        className="icon mail"><img src="/doc-icons/mail.svg" alt="" /></div>
        
        <div 
        onClick={() => {window.open('https://linkedin.com/in/aman-vishnoi-7a117a205', '_blank')}}
        className="icon link"><img src="/doc-icons/link.svg" alt="" /></div>
        
        <div 
        onClick={() => {setWindowState(prev => ({...prev, cli: !prev.cli}))}}
        className="icon cli"><img src="/doc-icons/cli.svg" alt="" /></div>
    </footer>
  )
}

export default Dock
