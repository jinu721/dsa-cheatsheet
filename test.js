

function addNoteAfterATarget(root,target,value){
    let current = root;
    const newNode = value;
    let prev;
    while(current!==null){
        if(current.value===target){
            
            break;
        }
        prev = current;
        current = current.next;
    }
}