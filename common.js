window.SUDOKU_PUZZLES = [
  { id:"easy-1",
    grid:"530070000600195000098000060800060003400803001700020006060000280000419005000080079",
    sol :"534678912672195348198342567859761423426853791713924856961537284287419635345286179" },
  { id:"med-1",
    grid:"000260701680070090190004500820100040004602900050003028009300074040050036703018000",
    sol :"435269781682571493197834562826195347374682915951743628519326874248957136763418259" },
  { id:"hard-1",
    grid:"300000000005009000200504000020000700160000058004000030000201006000700100000000004",
    sol :"349127865715869423286534917523418769167392458894675231458291376932746185671853294" }
];
function strToGrid(s){ const a=s.split("").map(c=>parseInt(c,10)||0); const g=[]; for(let r=0;r<9;r++){ g.push(a.slice(r*9,(r+1)*9)); } return g; }
function gridToStr(g){ return g.flat().join(""); }
function computeProgress(g){ let filled=0; for(let r=0;r<9;r++) for(let c=0;c<9;c++) if(g[r][c]) filled++; return filled; }
function conflictsAt(g,r,c,val){
  if(!val) return false;
  for(let i=0;i<9;i++){ if(i!==c && g[r][i]===val) return true; if(i!==r && g[i][c]===val) return true; }
  const br=Math.floor(r/3)*3, bc=Math.floor(c/3)*3;
  for(let rr=br; rr<br+3; rr++) for(let cc=bc; cc<bc+3; cc++){ if(!(rr===r&&cc===c) && g[rr][cc]===val) return true; }
  return false;
}
