class Stack{
    constructor(){
        this.items = []
    }
    isEmpty(){
        return this.items.length === 0;
    }

    push(value){
        return this.items.push(value)
    }
    pop(){
        if(this.isEmpty()){
            return undefined
        }

        return this.items.pop()
    }
    peak(){
        if(this.isEmpty()){
            return undefined
        }
        return this.items[this.items.length -1]
    }
    print(){
        console.log(this.items.slice().reverse().join("=>"))
    }
}

const stack = new Stack();
stack.push(10)
stack.push(20)
stack.push(30)
stack.print()
console.log(stack.pop())
console.log(stack.peak())
console.log(stack.pop())
console.log(stack.pop())
console.log(stack)
stack.print()