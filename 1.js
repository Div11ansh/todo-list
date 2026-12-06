let score = JSON.parse(localStorage.getItem('score')) || {
    win: 0,
    lose: 0,
    tie: 0
};
        
        display();
        let y='';
        let choose='';
        function computermove(){
            let x=Math.random();
            if(x>=0 && x<1/3){
             y='rock';
            }
            else if(x>=1/3 && x<2/3){
                      y='scissor';
            }
            else{
                y='paper';
            }
        }
      
        function player(u){
            computermove();
                  if(y==='rock'){
                    if(u==='rock')
                      {
                        choose=u;
                        score.tie+=1;
                      }
                      else if(u==='paper'){
                          choose=u;
                        score.lose+=1;
                      }
                      else if(u==='scissor'){
                         choose=u;
                        score.win+=1;
                      }
                  }
                  if(y==='paper'){
                    if(u==='rock')
                      {
                        choose=u;
                        score.lose+=1;
                      }
                      else if(u==='paper'){
                          choose=u;
                        score.tie+=1;
                      }
                      else if(u==='scissor'){
                         choose=u;
                        score.win+=1;
                      }
                  }
                  if(y==='scissor'){
                    if(u==='rock')
                      {
                        choose=u;
                        score.win+=1;
                      }
                      else if(u==='paper'){
                          choose=u;
                        score.lose+=1;
                      }
                      else if(u==='scissor'){
                         choose=u;
                        score.tie+=1;
                      }
                  }
                  localStorage.setItem('score',JSON.stringify(score));
                    console.log(document.querySelector('.k').innerHTML=`you-${choose}
         computer-${y}`);
         display();
        }
          function display(){
            console.log(document.querySelector('.o').innerHTML=`win:${score.win}. lose:${score.lose}. tie:${score.tie}`);
          }
          function reset(){
            localStorage.removeItem('score');
            score={
                win: 0,
    lose: 0,
    tie: 0
            };
            display();
          }
        
          
          function alerto()
          {
                alert(`you-${choose}
         computer-${y}.
          Wins: ${score.win}
Losses: ${score.lose}
Ties: ${score.tie}
         `);
          }