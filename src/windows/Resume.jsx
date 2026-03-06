import MacWindow from "./MacWindow"
import "./resume.scss"

const Resume = ({ windowName, setWindowState }) => {
  return (
    <MacWindow windowName={windowName} setWindowState={setWindowState}>
        <div className="resume-window">
            {/* <iframe src="/resume.pdf" frameborder="0"></iframe> */}
            <embed src="/resume.pdf" frameborder="0"></embed>
        </div>
    </MacWindow>
  )
}

export default Resume
