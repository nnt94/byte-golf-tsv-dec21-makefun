import f from'fs'
let n=f.readdirSync('/input')[0],r=(f.readFileSync('/input/'+n)+'').split('\n'),k=s=>s.split('\t')[1].replace(/\d+/g,m=>m.padStart(99,0))
r.pop()
r.sort((a,b)=>k(a)<k(b)?-1:k(a)>k(b)?1:0)
f.writeFileSync('/output/'+n.slice(0,-2)+'out',r.join('\n')+'\n')
