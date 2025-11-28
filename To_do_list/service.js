let tasks = [];
let idCounter = 1;

export const service = {
    getAll() {
        return tasks;
    },

    add(data) {
        const task = {
            id: idCounter++,
            title: data.title || "Untitled Task",
            priority: data.priority || "medium",
            completed: false
        };
        tasks.push(task);
        return task;
    },

    update(id, data) {
        const task = tasks.find(t => t.id === id);
        if (!task) return null;

        if (data.title) task.title = data.title;
        if (data.priority) task.priority = data.priority;
        if (data.completed !== undefined)
            task.completed = data.completed;

        return task;
    },

    delete(id) {
        const index = tasks.findIndex(t => t.id === id);
        if (index === -1) return null;

        return tasks.splice(index, 1)[0];
    }
};
