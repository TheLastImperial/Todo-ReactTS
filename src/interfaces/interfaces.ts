export interface ITask {
    id: Number,
    name: String,
    description: String,
    state: String
};

export interface IPageable {
    page: number,
    size: number,
    hasMode: boolean
};

export interface INewTask {
    name: String,
    description: String,
    state: String
};

export interface TaskProps {
    id: Number,
    name: String,
    description: String,
    state: String,
    deleteTask: (id:Number, state:String) => void
};

export interface TaskContainerProps {
    name: String,
    state: String,
    tasks: ITask[],
    createTask: Function
    deleteTask: (id:Number, state:String) => void
    pageable: IPageable,
    nextPage: Function
};

export interface TaskAddingProps {
    state: String,
    createTask: Function
};
