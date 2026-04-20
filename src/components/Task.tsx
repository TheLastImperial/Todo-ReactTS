import { useEffect, useRef } from "react";

import {
  draggable,
} from '@atlaskit/pragmatic-drag-and-drop/element/adapter';
import invariant from "tiny-invariant";
import type { TaskProps } from "../interfaces";

export const Task = ({id, name, description, state, deleteTask}: TaskProps) => {
    const ref = useRef(null);

    useEffect(()=>{
        const el = ref.current;
        invariant(el);
        return draggable({
            element: el,
            getInitialData: () => ({ id, name, description, state }),
        });
    }, []);

    return <div className="card mb-2" ref={ref}>
            <div className="card-header">
                {
                    name
                }
                <i className="bi bi-trash text-danger"
                    onClick={()=> deleteTask(id, state)}
                />
            </div>
            <div className="card-body">
                {
                    description
                }
            </div>
        </div>;
}