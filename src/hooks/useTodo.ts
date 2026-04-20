import { useEffect, useState } from "react"
import type { INewTask, IPageable, ITask } from "../interfaces";
import { useEnv } from "./useEnv";

export const useTodo = ()=>{
    const { VITE_HOST } = useEnv()
    const [todo, setTodo] = useState<ITask[]>([]);
    const [doing, setDoing] = useState<ITask[]>([]);
    const [done, setDone] = useState<ITask[]>([]);
    const [todoPageable, setTodoPageable] = useState<IPageable>({
        page: 1,
        size: 5,
        hasMode: false
    });
    const [doingPageable, setDoingPageable] = useState<IPageable>({
        page: 1,
        size: 5,
        hasMode: false
    })
    const [donePageable, setDonePageable] = useState<IPageable>({
        page: 1,
        size: 5,
        hasMode: false
    })
    const moveTask = (from: String, to: String, data: ITask) => {
        switch(from){
            case "TODO":
                setTodo(todo.filter(ele => ele.id != data.id));
                break;
            case "DOING":
                setDoing(doing.filter(ele => ele.id != data.id));
                break;
            case "DONE":
                setDone(done.filter(ele => ele.id != data.id));
                break;
        }
        switch(to){
            case "TODO":
                setTodo(l => [...l, data])
                break;
            case "DOING":
                setDoing(l => [...l, data])
                break;
            case "DONE":
                setDone(l => [...l, data])
                break;
        }
    };

    const getByState = async(state:String, page:number, size: number) => {
        const params = await new URLSearchParams([
            ['state', state + ""],
            ['page', page + ""],
            ['size', size + ""]
        ]).toString();
        const response = await fetch(`${VITE_HOST}/todos?${params}`, {
            headers: {
                "Content-type": "application/json"
            }
        });
        if(!response.ok)
            return
        const data = await response.json();
        const contentData = (data.content as unknown) as ITask[]
        contentData.forEach(task => moveTask('', task.state, task))

        switch(state){
            case "TODO":
                setTodoPageable({
                    page, size, hasMode: !data.last
                });
                break;
            case "DOING":
                setDoingPageable({
                    page, size, hasMode: !data.last
                })
                break;
            case "DONE":
                setDonePageable({
                    page, size, hasMode: !data.last
                })
                break;
        }

    };

    const create = async(rq: INewTask)=>{

        const response = await (await fetch(`${VITE_HOST}/todos`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(rq)
        }))
        const data = await response.json();
        moveTask("", data.state, data);
        return data;
    };
    const updateState = async(task:ITask, newState:String) => {
        if(task.state === newState)
            return;
        const fromState = task.state;

        task.state = newState
        const response = await fetch(`${VITE_HOST}/todos/${task.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(task)
        });
        if(!response.ok)
            return
        moveTask(fromState, task.state, task);
    }
    const onDelete = async(id: Number, state: String)=>{
        const response = await fetch(`${VITE_HOST}/todos/${id}`,{
            method: "DELETE",
            headers:{
                "Content-Type": "application/json"
            }
        });
        if(!response.ok)
            return
        switch(state){
            case "TODO":
                setTodo(todo.filter(ele => ele.id != id));
                break;
            case "DOING":
                setDoing(doing.filter(ele => ele.id != id));
                break;
            case "DONE":
                setDone(done.filter(ele => ele.id != id));
                break;
        }
    };

    useEffect(()=>{
        getByState('TODO', 1, 5);
        getByState('DONE', 1, 5);
        getByState('DOING', 1, 5);
    }, []);

    return {
        todo,
        todoPageable,
        doing,
        doingPageable,
        done,
        donePageable,
        moveTask,
        getByState,
        create,
        onDelete,
        updateState
    }
}