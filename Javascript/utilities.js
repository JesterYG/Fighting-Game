<<<<<<< HEAD
function rectangularCollision({rect1, rect2}) {
    return (
      rect1.attackBox.position.x + rect1.attackBox.width >= rect2.position.x &&
      rect1.attackBox.position.x <= rect2.position.x + rect2.width &&
      rect1.attackBox.position.y + rect1.attackBox.height >= rect2.position.y &&
      rect1.attackBox.position.y <= rect2.position.y + rect2.height 
    )    
  }
  
  function determineWinner({player, enemy, timerId}){
    clearTimeout(timerId)
      document.querySelector('#displayText').style.display = 'flex' 
      if (player.health === enemy.health) {
        document.querySelector('#displayText').innerHTML = 'Tie'
        } else if (player.health > enemy.health){
          document.querySelector('#displayText').innerHTML = 'Player 1 Wins'
        } else if (enemy.health > player.health){
          document.querySelector('#displayText').innerHTML = 'Player 2 Wins'
        }
  }
  
  let timer = 60
  let timerId
  function decreaseTimer() {
    if (timer > 0){
      timerId = setTimeout(decreaseTimer, 1000)
      timer--
      document.querySelector('#timer').innerHTML = timer
    }
  if (timer === 0){
    determineWinner({player, enemy, timerId})
    }
=======
function rectangularCollision({rect1, rect2}) {
    return (
      rect1.attackBox.position.x + rect1.attackBox.width >= rect2.position.x &&
      rect1.attackBox.position.x <= rect2.position.x + rect2.width &&
      rect1.attackBox.position.y + rect1.attackBox.height >= rect2.position.y &&
      rect1.attackBox.position.y <= rect2.position.y + rect2.height 
    )    
  }
  
  function determineWinner({player, enemy, timerId}){
    clearTimeout(timerId)
      document.querySelector('#displayText').style.display = 'flex' 
      if (player.health === enemy.health) {
        document.querySelector('#displayText').innerHTML = 'Tie'
        } else if (player.health > enemy.health){
          document.querySelector('#displayText').innerHTML = 'Player 1 Wins'
        } else if (enemy.health > player.health){
          document.querySelector('#displayText').innerHTML = 'Player 2 Wins'
        }
  }
  
  let timer = 60
  let timerId
  function decreaseTimer() {
    if (timer > 0){
      timerId = setTimeout(decreaseTimer, 1000)
      timer--
      document.querySelector('#timer').innerHTML = timer
    }
  if (timer === 0){
    determineWinner({player, enemy, timerId})
    }
>>>>>>> ebdd24fde75edf655d833e5f9a54b53a963e6eb6
  }