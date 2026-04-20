import { useEffect } from "react";
import { TaskContainer } from "./TaskContainer";
import {
    monitorForElements
} from '@atlaskit/pragmatic-drag-and-drop/element/adapter';
import type { INewTask, ITask } from "../interfaces";
import { useTodo } from "../hooks/useTodo";


export const TodoContainer = () => {

    const { 
        todo, doing, done,
        todoPageable,
        doingPageable,
        donePageable,
        getByState,
        create,
        onDelete,
        updateState
    } = useTodo();


    const createTask = (data: INewTask) => {
        create(data);
    };
    const deleteTask=(id:Number, state:String)=>{   
        onDelete(id, state);
    }

    useEffect(()=>{
        return monitorForElements({
            onDrop: ({source, location})=>{
                console.log(source.data.type)
                const destination = location.current.dropTargets[0];
                const initial = location.initial.dropTargets[0];
                if (!destination || !initial) {
                    // if dropped outside of any drop targets
                    return;
                }
                const sourceData = (source.data as unknown) as ITask;
                const toKey = destination.data.state + "";
                updateState(sourceData, toKey)
            }
        })
    }, [todo, doing, done]);

    return <div className="container" style={{"marginTop": "50px"}}>
            <div className="row">
                <TaskContainer
                    state="TODO"
                    name="TODO"
                    tasks={todo}
                    createTask={createTask}
                    deleteTask={deleteTask}
                    pageable={todoPageable}
                    nextPage={getByState}
                />
                <TaskContainer
                    state="DOING"
                    name="DOING"
                    tasks={doing}
                    createTask={createTask}
                    deleteTask={deleteTask}
                    pageable={doingPageable}
                    nextPage={getByState}
                />
                <TaskContainer
                    state="DONE"
                    name="DONE"
                    tasks={done}
                    createTask={createTask}
                    deleteTask={deleteTask}
                    pageable={donePageable}
                    nextPage={getByState}
                />
            </div>
        </div>;
}