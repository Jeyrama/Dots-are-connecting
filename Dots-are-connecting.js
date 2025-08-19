/*
Notes:
  There are 2-26 dots labelled a b c ...
  Make lines to connect the dots a -> b, b -> c, etc
  The line char is *
  Use only straight lines - vertical, horizontal, or diagonals of a square
  The paper is rectangular - \n terminates every line
  All input is valid
*/


// Solution

function connectTheDots(paper) {
  paper = paper.slice(0,-1).split('\n').map(s => [...s]);
  paper.reduce(
      (a,r,i) => r.reduce((a,c,j) => (c==' '||a.push({c,i,j}), a), a), []
  ).sort((a,b) => a.c<b.c ? -1 : 1).forEach((d,i,a) => {
      if (!i) return paper[d.i][d.j] = '*'; else a = a[i-1];
      var dr = Math.sign(d.i-a.i), dc= Math.sign(d.j-a.j);
      do paper[a.i+=dr][a.j+=dc] = '*'; while (a.i!=d.i || a.j!=d.j);
  });
  return paper.reduce((s,r) => s+r.join('')+'\n','');
}

// or