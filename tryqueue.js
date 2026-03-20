class Queue{
    constructor(){
        this.items = [];
    }
    enqueue(element){
        this.items.push(element);
    }
    dequeue(){
        if(this.isEmpty()){
            return "Queue is empty";
        }
        return this.items.shift();
    }
    front(){
        if(this.isEmpty()){
            return "Queue is empty";
        }
        return this.items[0];
    }
    isEmpty(){
        return this.items.length === 0;
    }
    size(){
        return this.items.length;
    }
    printQueue(){
        console.log(this.items.join(" -> "));
    }
}

const queue = new Queue();

queue.enqueue("A");
queue.enqueue("B");
queue.enqueue("C");

queue.printQueue();
console.log("Front element:",queue.front());
console.log("Removed:",queue.dequeue());
queue.printQueue();

console.log("Queue size:", queue.size());
console.log("Is empty?",queue.isEmpty());