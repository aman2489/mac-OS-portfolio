import githubData from "../assets/github.json"
import MacWindow from './MacWindow'
import "./github.scss"

const GitCard = ({data = {id: 1,image:"",title:"",description:"",tag:[],repoLink:"",demoLink:""}}) => {
    return <div className="card">
        <img src={data.image} alt="" />
        <h1>{data.title}</h1>
        <p>{data.description}</p>
        <div className="tags">
            {
                data.tag.map(tag => <p className="tag">{tag}</p>)
            }
        </div>
        <div className="urls">
            <a target="_blank" href={data.repoLink}>Repository</a>
            {data.demoLink && <a target="_blank" href={data.demoLink}>Demo Link</a>}
        </div>
    </div>
}

const Github = ({ windowName, setWindowState }) => {
  return (
    <MacWindow windowName={windowName} setWindowState={setWindowState}>
        <div className="cards">
            {githubData.map((project,idx) => {
                return <GitCard key={idx} data = {project}/>
            })}
        </div>
    </MacWindow>
  )
}

export default Github
