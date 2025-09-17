import styles from "./ToDoList.module.css";
import { useToDoList } from "./useToDoList.ts"; 

function ToDoList()
{
    const {
        task,
        info,
        handleAddTask,
        handleTypeInfoTask,
        // handleToggleTask,
        handleDeleteOrActive,
        handleGoUp,
        handleGoDown,
    } = useToDoList();

    return (
        <>
            <h2 className={styles.h2}>To Do List</h2>
            <div id={styles.inputDiv}>
                <input type="text" name="task" id={styles.taskInput} placeholder="Enter a task" value={info} onChange={handleTypeInfoTask}/>
                <button id={styles.taskButtonAdd} className={styles.btns} onClick={handleAddTask}>Add</button>
            </div>
            <ul id={styles.taskList}>
            {
                // 
                task.map((element, key) => <li className={element.isFinished ? `${styles.finishedLi} ${styles.task_item}`:`${styles.task_item}`} key={key}>
                    {element.isFinished ? <div className={styles.horizontalRole}></div> : <></>}
                    <p style={{margin: "auto"}} className={element.isFinished ? `${styles.finished}`:``}>
                        {element.info}
                    </p>
                    <div id={styles.listBtns}>
                        <button className={`${styles.btnDelete} ${styles.btns}`} onClick={(e) => handleDeleteOrActive(key, e)}>
                            {element.isFinished ? "Reativar": "Deletar"}
                        </button>
                        <button className={`${styles.btnToDoList} ${styles.btns}`} onClick={() => handleGoUp(key)}>☝️</button>
                        <button className={`${styles.btnToDoList} ${styles.btns}`} onClick={() => handleGoDown(key)}>👇</button>
                    </div>
                </li>)
            }
            </ul>
        </>
    );
}

export default ToDoList;



/**
    const [task, setTask] = useState<Task[]>([
        {info: "List to You", isFinished: false},
        {info: "Nothing I Can du", isFinished: false},
    ]);

    const [info, setInfo] = useState("");

    function handleAddTask(){
        const nTask = {
            info: info,
            isFinished: false,
        }

        setTask(t => [...t, nTask].sort(sortByActive));
        setInfo("");
    }

    function handleTypeInfoTask(e){
        setInfo(i => e.target.value);
    }

    function handleGoUp(id){
        if(id != 0){
            var taskList = [...task];
            let [first, other] = [task[id], task[id - 1]];
            
            taskList[id-1] = first;
            taskList[id] = other;
        
            setTask(t => taskList);
        }
    }
    function handleGoDown(id){
        if(id != task.length - 1){
            var taskList = [...task];
            let [first, other] = [task[id], task[id + 1]];
            
            taskList[id+1] = first;
            taskList[id] = other;
        
            setTask(t => taskList);
        }
    }

    function sortByActive(a,b){
        if (a.isFinished && !b.isFinished) {
            return 1;
        }
        if (!a.isFinished && b.isFinished) {
            return -1;
        }
        return 0;
    }
    function handleDeleteOrActive(id, e){
        var bools = task[id].isFinished;
        var taskList = [...task];

        taskList[id].isFinished = !bools;
        taskList.sort(sortByActive);
        
        setTask(t => taskList);

        // console.log(e.target.innerText);
    }
*/