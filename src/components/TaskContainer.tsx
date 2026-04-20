import { useEffect, useRef, useState } from "react";
import type { INewTask, TaskContainerProps } from "../interfaces";
import invariant from "tiny-invariant";
import { Task } from "./Task";
import {
  dropTargetForElements,
} from '@atlaskit/pragmatic-drag-and-drop/element/adapter';
import { TaskAdding } from "./TaskAdding";
import InfiniteScroll from "react-infinite-scroll-component";

export const TaskContainer = ({
            name, state, tasks, createTask: doCreateTask, deleteTask:doDeleteTask,
            pageable, nextPage
        }: TaskContainerProps
    ) => {
    const ref = useRef(null);
    const [isAdding, setIsAdding] = useState(false);

    const handleAdding = () => {
        setIsAdding(true);
    };

    const createTask = (data: INewTask)=> {
        setIsAdding(false);
        doCreateTask(data);
    };

    useEffect(()=> {
        const el = ref.current;
        invariant(el);
        return dropTargetForElements({
            element: el,
            getData: ()=> ({state})
        })
    }, []);
    
    return <div className="col-4" ref={ref} >
            <h2>
                {name}
                <button
                    type="button"
                    onClick={handleAdding}
                >
                    +
                </button>
            </h2>
            {
                isAdding && <TaskAdding state={state} createTask={createTask}/>
            }
            <InfiniteScroll
                dataLength={tasks.length}
                hasMore={pageable.hasMode}
                next={()=> {nextPage(state, pageable.page + 1, pageable.size)}}
                refreshFunction={()=> {nextPage(state, pageable.page + 1, pageable.size)}}
                loader={
                    <p>Cangando...</p>
                }
                pullDownToRefresh
                pullDownToRefreshThreshold={6}
            >
            {
                tasks.map(task => {
                    return <Task key={task.id + ""}
                        id={ task.id }
                        name={task.name}
                        description={task.description}
                        state={task.state}
                        deleteTask={doDeleteTask}
                    />
                })
            }
            </InfiniteScroll>
            
        </div>;
}