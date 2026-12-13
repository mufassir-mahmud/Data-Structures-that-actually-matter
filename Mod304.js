class Queue{
    constructor(){
        this.items = []
    }
    isEmpty(){
        return this.items.length === 0;
    }
    enqueue(value){
        this.items.push(value)
    }
    dequeue(){
        if(this.isEmpty()){
            return undefined
        }

        return this.items.shift()
    }
    peek(){
        if(this.isEmpty()){
            return undefined
        }
        return this.items[0]
    }
    print(){
        console.log("Start -> ",this.items.slice().reverse().join("->"),"End ->")
    }
}

const queue = new Queue()
queue.enqueue(10)
queue.enqueue(20)
console.log(queue.peek())
queue.enqueue(30)

queue.enqueue(40)

queue.print()
queue.dequeue()
queue.print()