const canvas=document.getElementById("canvas")
const ctx=canvas.getContext("2d")

class Node{
constructor(value){
this.value=value
this.left=null
this.right=null
this.height=1
}
}

let root=null

function height(n){
return n?n.height:0
}

function max(a,b){
return a>b?a:b
}

function balance(n){
return n?height(n.left)-height(n.right):0
}

function rightRotate(y){
let x=y.left
let t=x.right

x.right=y
y.left=t

y.height=max(height(y.left),height(y.right))+1
x.height=max(height(x.left),height(x.right))+1

return x
}

function leftRotate(x){
let y=x.right
let t=y.left

y.left=x
x.right=t

x.height=max(height(x.left),height(x.right))+1
y.height=max(height(y.left),height(y.right))+1

return y
}

function insertNode(node,value){
if(!node)return new Node(value)

if(value<node.value)
node.left=insertNode(node.left,value)
else if(value>node.value)
node.right=insertNode(node.right,value)
else
return node

node.height=1+max(height(node.left),height(node.right))

let b=balance(node)

if(b>1&&value<node.left.value)
return rightRotate(node)

if(b<-1&&value>node.right.value)
return leftRotate(node)

if(b>1&&value>node.left.value){
node.left=leftRotate(node.left)
return rightRotate(node)
}

if(b<-1&&value<node.right.value){
node.right=rightRotate(node.right)
return leftRotate(node)
}

return node
}

function insert(){
let v=parseInt(document.getElementById("value").value)
if(isNaN(v))return
root=insertNode(root,v)
draw()
}

function clearTree(){
root=null
draw()
}

function draw(){
ctx.clearRect(0,0,canvas.width,canvas.height)
drawNode(root,canvas.width/2,60,260)
}

function drawEdge(x1,y1,x2,y2){
ctx.beginPath()
ctx.moveTo(x1,y1+22)
let mx=(x1+x2)/2
ctx.quadraticCurveTo(mx,y1+60,x2,y2-22)
ctx.strokeStyle="rgba(255,255,255,0.7)"
ctx.lineWidth=2
ctx.stroke()
}

function drawNode(node,x,y,offset){
if(!node)return

ctx.save()

ctx.shadowColor="rgba(0,0,0,0.45)"
ctx.shadowBlur=12
ctx.shadowOffsetY=4

let grad=ctx.createRadialGradient(x-6,y-6,6,x,y,24)
grad.addColorStop(0,"#86efac")
grad.addColorStop(1,"#16a34a")

ctx.beginPath()
ctx.arc(x,y,22,0,Math.PI*2)
ctx.fillStyle=grad
ctx.fill()
ctx.lineWidth=2
ctx.strokeStyle="#14532d"
ctx.stroke()

ctx.restore()

ctx.fillStyle="#ffffff"
ctx.font="bold 14px Segoe UI"
ctx.textAlign="center"
ctx.textBaseline="middle"
ctx.fillText(node.value,x,y)

if(node.left){
drawEdge(x,y,x-offset,y+80)
drawNode(node.left,x-offset,y+80,offset/1.7)
}

if(node.right){
drawEdge(x,y,x+offset,y+80)
drawNode(node.right,x+offset,y+80,offset/1.7)
}
}