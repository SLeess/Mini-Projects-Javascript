import { useState, useCallback } from "react";

export interface Task {
    info: string;
    isFinished: boolean;
}

// O nome da função OBRIGATORIAMENTE começa com "use"
export function useToDoList() {
    const [task, setTask] = useState<Task[]>([
        { info: "Aprender Hooks Customizados", isFinished: false },
        { info: "Reutilizar lógica", isFinished: false },
    ]);

    const [info, setInfo] = useState("");

    const sortByActive = (a: Task, b: Task) => {
        if (a.isFinished && !b.isFinished) return 1;
        if (!a.isFinished && b.isFinished) return -1;
        return 0;
    };

    const handleAddTask = useCallback(() => {
        if (info.trim() === "") return;
        const nTask = {
            info: info,
            isFinished: false,
        };
        setTask(currentTasks => [...currentTasks, nTask].sort(sortByActive));
        setInfo("");
    }, [info]); // A função só será recriada se 'info' mudar.

    const handleTypeInfoTask = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        setInfo(e.target.value);
    }, []); // Array vazio significa que a função nunca será recriada.

    const handleDeleteOrActive = function(id, e){
        var bools = task[id].isFinished;
        var taskList = [...task];

        taskList[id].isFinished = !bools;
        taskList.sort(sortByActive);
        
        setTask(t => taskList);
    }

    const handleGoUp = useCallback((index: number) => {
        if (index > 0) {
            setTask(currentTasks => {
                const updatedTasks = [...currentTasks];
                [updatedTasks[index - 1], updatedTasks[index]] = [updatedTasks[index], updatedTasks[index - 1]];
                return updatedTasks;
            });
        }
    }, []);

    const handleGoDown = useCallback((index: number) => {
        if (index < task.length - 1) {
            setTask(currentTasks => {
                const updatedTasks = [...currentTasks];
                [updatedTasks[index + 1], updatedTasks[index]] = [updatedTasks[index], updatedTasks[index + 1]];
                return updatedTasks;
            });
        }
        console.log(index);
    }, []);

    return {
        task,
        info,
        handleAddTask,
        handleTypeInfoTask,
        handleDeleteOrActive,
        handleGoUp,
        handleGoDown,
    };
}