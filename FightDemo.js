<<<<<<< HEAD
const canvas = document.querySelector('canvas')
const c = canvas.getContext('2d')

canvas.width = 1024
canvas.height = 576

c.fillRect(0, 0, canvas.width, canvas.height)

const gravity = 0.75

const background = new Sprite({
  position: {
    x: 0,
    y: 0
  },
  imageSrc: "./Sprites/background.png"
})

const shop = new Sprite({
  position: {
    x: 590,
    y: 241.5
  },
  imageSrc: "./Sprites/shop.png",
  scale: 1.9,
  framesMax: 6
})

const player = new Fighter({
  position: {
    x: 0,
    y: 0
  },
  velocity: {
   x: 0,
   y: 0
  },
  offset: {
    x: 0,
    y: 0
  },
  imageSrc: "./Sprites/samuraiMack/Idle.png",
  framesMax: 8, 
  scale: 2.5,
  offset: {
    x: 215,
    y: 155
  },
  sprites: {
    idle: {
      imageSrc: './Sprites/samuraiMack/Idle.png',
      framesMax: 8
    },
    run: {
      imageSrc: './Sprites/samuraiMack/Run.png',
      framesMax: 8,
    },
    jump: {
      imageSrc: './Sprites/samuraiMack/Jump.png',
      framesMax: 2,
    },
    fall: {
      imageSrc: './Sprites/samuraiMack/Fall.png',
      framesMax: 2,
    },
    attack1: {
      imageSrc: './Sprites/samuraiMack/Attack1.png',
      framesMax: 6,
    },
    takeHit: {
      imageSrc: './Sprites/samuraiMack/Take Hit - white silhouette.png',
      framesMax: 4,
    },
    death: {
      imageSrc: './Sprites/samuraiMack/Death.png',
      framesMax: 6,
    }
  },
  attackBox: {
    offset: {
      x: 100,
      y: 50
    },
    width: 160,
    height: 50
  }
})


const enemy = new Fighter({
  position: {
    x: 400,
    y: 100
  },
  velocity: {
    x: 0,
    y: 0
  },
  color: 'blue',
  offset: {
    x: -50,
    y: 0
  },
  imageSrc: "./Sprites/Kenji/Idle.png",
  framesMax: 4, 
  scale: 2.5,
  offset: {
    x: 215,
    y: 170
  },
  sprites: {
    idle: {
      imageSrc: './Sprites/Kenji/Idle.png',
      framesMax: 4,
    },
    run: {
      imageSrc: './Sprites/Kenji/Run.png',
      framesMax: 8,
    },
    jump: {
      imageSrc: './Sprites/Kenji/Jump.png',
      framesMax: 2,
    },
    fall: {
      imageSrc: './Sprites/Kenji/Fall.png',
      framesMax: 2,
    },
    attack1: {
      imageSrc: './Sprites/Kenji/Attack1.png',
      framesMax: 4,
    },
    takeHit: {
      imageSrc: './Sprites/Kenji/Take hit.png',
      framesMax: 3,
    },
    death: {
      imageSrc: './Sprites/Kenji/Death.png',
      framesMax: 7,
    }

  },
  attackBox : {
    offset: {
      x: -160,
      y: 50
    },
    width: 160,
    height: 50
  }
})

console.log(player);

const keys = {
    d: {
        pressed: false
    },
    a: {
        pressed: false
    },
    ArrowRight: {
        pressed: false
    },
    ArrowLeft: {
        pressed: false
    }
}



decreaseTimer()

function animate() {
    window.requestAnimationFrame(animate)
    c.fillStyle = 'black'
    c.fillRect(0, 0 , canvas.width, canvas.height)

    background.update()
    shop.update()

    c.fillStyle = 'rgba(255, 255, 255, 0.1)'
    c.fillRect(0, 0, canvas.width, canvas.height)

    player.update()
    enemy.update()

    player.velocity.x = 0
    enemy.velocity.x = 0

    // Player Movement
    
    if (keys.a.pressed && player.lastKey === 'a') {
        player.velocity.x = -5
        player.switchSprite('run')
    } else if (keys.d.pressed && player.lastKey === 'd') {
        player.velocity.x = 5
        player.switchSprite('run')
    } else {
      player.switchSprite('idle')
    }

    //  Player Jumping
    if (player.velocity.y < 0){
      player.switchSprite('jump')
    } else if (player.velocity.y > 0){
      player.switchSprite('fall')
    }

    // Enemy Movement
    if (keys.ArrowLeft.pressed && enemy.lastKey === 'ArrowLeft') {
        enemy.velocity.x = -5
        enemy.switchSprite('run')
    } else if (keys.ArrowRight.pressed && enemy.lastKey === 'ArrowRight') {
        enemy.velocity.x = 5
        enemy.switchSprite('run')
    } else {
      enemy.switchSprite('idle')
    }

      // Enemy Jumping
      if (enemy.velocity.y < 0){
        enemy.switchSprite('jump')
      } else if (enemy.velocity.y > 0){
        enemy.switchSprite('fall')
      }

    // Collision Detection & Enemy Hit
    if (rectangularCollision({
      rect1: player,
      rect2: enemy
    }) && player.isAttacking && player.framesCurrent === 4
    ) { 
      enemy.takeHit()
      player.isAttacking = false
      gsap.to('#enemyHealth', {
        width: enemy.health + '%'
      })
    } 

    // If player misses
    if (player.isAttacking && player.framesCurrent === 4 
    ){
      player.isAttacking = false
    }

    // Player hit
    if (rectangularCollision({
      rect1: enemy,
      rect2: player
    }) && enemy.isAttacking && enemy.framesCurrent === 2
    ) { 
      player.takeHit()
      enemy.isAttacking = false
      gsap.to('#playerHealth', {
        width: player.health + '%'
      })
    }

    // If enemy misses
    if (enemy.isAttacking && enemy.framesCurrent === 2 ){
      enemy.isAttacking = false
    }

    // end game based on health
    if (enemy.health <= 0 || player.health <= 0){
      determineWinner({player, enemy, timerId})
    }
}

animate()

window.addEventListener('keydown', (event) => {
  if (!player.dead){
  switch (event.key){
    case 'd':
      keys.d.pressed = true
      player.lastKey = 'd'
      break
    
    case 'a':
      keys.a.pressed = true
      player.lastKey = 'a'
      break
      
    case 'w':
      player.velocity.y = -15
      break

    case 'e':
      player.attack()
      break
    }
  }

    if (!enemy.dead){
    switch (event.key){
      case 'ArrowRight':
        keys.ArrowRight.pressed = true
        enemy.lastKey = 'ArrowRight'
        break
         
      case 'ArrowLeft':
        keys.ArrowLeft.pressed = true
        enemy.lastKey = 'ArrowLeft'
        break
           
      case 'ArrowUp':
        enemy.velocity.y = -15
        break
  
      case 'ArrowDown':
        enemy.attack() 
        break
    }
  }
})

window.addEventListener('keyup', (event) => {
  switch (event.key){
    // Player Keys
    case 'd':
      keys.d.pressed = false
      break
    
    case 'a':
      keys.a.pressed = false
      break
        
    // Enemy keys
    case 'ArrowRight':
      keys.ArrowRight.pressed = false
      break
     
    case 'ArrowLeft':
      keys.ArrowLeft.pressed = false
      break
    }
=======
const canvas = document.querySelector('canvas')
const c = canvas.getContext('2d')

canvas.width = 1024
canvas.height = 576

c.fillRect(0, 0, canvas.width, canvas.height)

const gravity = 0.75

const background = new Sprite({
  position: {
    x: 0,
    y: 0
  },
  imageSrc: "./Sprites/background.png"
})

const shop = new Sprite({
  position: {
    x: 590,
    y: 241.5
  },
  imageSrc: "./Sprites/shop.png",
  scale: 1.9,
  framesMax: 6
})

const player = new Fighter({
  position: {
    x: 0,
    y: 0
  },
  velocity: {
   x: 0,
   y: 0
  },
  offset: {
    x: 0,
    y: 0
  },
  imageSrc: "./Sprites/samuraiMack/Idle.png",
  framesMax: 8, 
  scale: 2.5,
  offset: {
    x: 215,
    y: 155
  },
  sprites: {
    idle: {
      imageSrc: './Sprites/samuraiMack/Idle.png',
      framesMax: 8
    },
    run: {
      imageSrc: './Sprites/samuraiMack/Run.png',
      framesMax: 8,
    },
    jump: {
      imageSrc: './Sprites/samuraiMack/Jump.png',
      framesMax: 2,
    },
    fall: {
      imageSrc: './Sprites/samuraiMack/Fall.png',
      framesMax: 2,
    },
    attack1: {
      imageSrc: './Sprites/samuraiMack/Attack1.png',
      framesMax: 6,
    },
    takeHit: {
      imageSrc: './Sprites/samuraiMack/Take Hit - white silhouette.png',
      framesMax: 4,
    },
    death: {
      imageSrc: './Sprites/samuraiMack/Death.png',
      framesMax: 6,
    }
  },
  attackBox: {
    offset: {
      x: 100,
      y: 50
    },
    width: 160,
    height: 50
  }
})


const enemy = new Fighter({
  position: {
    x: 400,
    y: 100
  },
  velocity: {
    x: 0,
    y: 0
  },
  color: 'blue',
  offset: {
    x: -50,
    y: 0
  },
  imageSrc: "./Sprites/Kenji/Idle.png",
  framesMax: 4, 
  scale: 2.5,
  offset: {
    x: 215,
    y: 170
  },
  sprites: {
    idle: {
      imageSrc: './Sprites/Kenji/Idle.png',
      framesMax: 4,
    },
    run: {
      imageSrc: './Sprites/Kenji/Run.png',
      framesMax: 8,
    },
    jump: {
      imageSrc: './Sprites/Kenji/Jump.png',
      framesMax: 2,
    },
    fall: {
      imageSrc: './Sprites/Kenji/Fall.png',
      framesMax: 2,
    },
    attack1: {
      imageSrc: './Sprites/Kenji/Attack1.png',
      framesMax: 4,
    },
    takeHit: {
      imageSrc: './Sprites/Kenji/Take hit.png',
      framesMax: 3,
    },
    death: {
      imageSrc: './Sprites/Kenji/Death.png',
      framesMax: 7,
    }

  },
  attackBox : {
    offset: {
      x: -160,
      y: 50
    },
    width: 160,
    height: 50
  }
})

console.log(player);

const keys = {
    d: {
        pressed: false
    },
    a: {
        pressed: false
    },
    ArrowRight: {
        pressed: false
    },
    ArrowLeft: {
        pressed: false
    }
}



decreaseTimer()

function animate() {
    window.requestAnimationFrame(animate)
    c.fillStyle = 'black'
    c.fillRect(0, 0 , canvas.width, canvas.height)

    background.update()
    shop.update()

    c.fillStyle = 'rgba(255, 255, 255, 0.1)'
    c.fillRect(0, 0, canvas.width, canvas.height)

    player.update()
    enemy.update()

    player.velocity.x = 0
    enemy.velocity.x = 0

    // Player Movement
    
    if (keys.a.pressed && player.lastKey === 'a') {
        player.velocity.x = -5
        player.switchSprite('run')
    } else if (keys.d.pressed && player.lastKey === 'd') {
        player.velocity.x = 5
        player.switchSprite('run')
    } else {
      player.switchSprite('idle')
    }

    //  Player Jumping
    if (player.velocity.y < 0){
      player.switchSprite('jump')
    } else if (player.velocity.y > 0){
      player.switchSprite('fall')
    }

    // Enemy Movement
    if (keys.ArrowLeft.pressed && enemy.lastKey === 'ArrowLeft') {
        enemy.velocity.x = -5
        enemy.switchSprite('run')
    } else if (keys.ArrowRight.pressed && enemy.lastKey === 'ArrowRight') {
        enemy.velocity.x = 5
        enemy.switchSprite('run')
    } else {
      enemy.switchSprite('idle')
    }

      // Enemy Jumping
      if (enemy.velocity.y < 0){
        enemy.switchSprite('jump')
      } else if (enemy.velocity.y > 0){
        enemy.switchSprite('fall')
      }

    // Collision Detection & Enemy Hit
    if (rectangularCollision({
      rect1: player,
      rect2: enemy
    }) && player.isAttacking && player.framesCurrent === 4
    ) { 
      enemy.takeHit()
      player.isAttacking = false
      gsap.to('#enemyHealth', {
        width: enemy.health + '%'
      })
    } 

    // If player misses
    if (player.isAttacking && player.framesCurrent === 4 
    ){
      player.isAttacking = false
    }

    // Player hit
    if (rectangularCollision({
      rect1: enemy,
      rect2: player
    }) && enemy.isAttacking && enemy.framesCurrent === 2
    ) { 
      player.takeHit()
      enemy.isAttacking = false
      gsap.to('#playerHealth', {
        width: player.health + '%'
      })
    }

    // If enemy misses
    if (enemy.isAttacking && enemy.framesCurrent === 2 ){
      enemy.isAttacking = false
    }

    // end game based on health
    if (enemy.health <= 0 || player.health <= 0){
      determineWinner({player, enemy, timerId})
    }
}

animate()

window.addEventListener('keydown', (event) => {
  if (!player.dead){
  switch (event.key){
    case 'd':
      keys.d.pressed = true
      player.lastKey = 'd'
      break
    
    case 'a':
      keys.a.pressed = true
      player.lastKey = 'a'
      break
      
    case 'w':
      player.velocity.y = -15
      break

    case 'e':
      player.attack()
      break
    }
  }

    if (!enemy.dead){
    switch (event.key){
      case 'ArrowRight':
        keys.ArrowRight.pressed = true
        enemy.lastKey = 'ArrowRight'
        break
         
      case 'ArrowLeft':
        keys.ArrowLeft.pressed = true
        enemy.lastKey = 'ArrowLeft'
        break
           
      case 'ArrowUp':
        enemy.velocity.y = -15
        break
  
      case 'ArrowDown':
        enemy.attack() 
        break
    }
  }
})

window.addEventListener('keyup', (event) => {
  switch (event.key){
    // Player Keys
    case 'd':
      keys.d.pressed = false
      break
    
    case 'a':
      keys.a.pressed = false
      break
        
    // Enemy keys
    case 'ArrowRight':
      keys.ArrowRight.pressed = false
      break
     
    case 'ArrowLeft':
      keys.ArrowLeft.pressed = false
      break
    }
>>>>>>> ebdd24fde75edf655d833e5f9a54b53a963e6eb6
})