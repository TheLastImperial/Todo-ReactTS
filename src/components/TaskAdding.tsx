import { useForm } from "react-hook-form";
import type { INewTask, TaskAddingProps } from "../interfaces";

export const TaskAdding = ({state, createTask}: TaskAddingProps) => {
    const { register, handleSubmit } = useForm<INewTask>()
    const onSubmit = (data: INewTask) => {
        createTask(data);
    };

    return <div className="card" >
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="card-header">
                    <input
                        type="text"
                        {
                            ...register("name")
                        }
                    />
                </div>
                <div className="card-body">
                    <input type="text"
                        {
                            ...register("description")
                        }
                    />
                    <input type="hidden"
                        defaultValue={`${state}`}
                        {
                            ...register("state")
                        }
                    />
                </div>
                <div className="card-footer">
                    <button type="button" className="btn btn-danger">Cancel</button>
                    <button type="submit" className="btn btn-primary ms-2">Save</button>
                </div>
            </form>
        </div>;
}