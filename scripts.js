body = document.querySelector("body")

tileMakerFunction = function(tileName){
    let name = tileName;
    let mark = "";
    return{ name, mark}
}

gameboard = (()=>{
    let gameboardSquareListings = ["top_left", "top_middle","top_right","middle_left","middle_middle","middle_right","bottom_left","bottom_middle","bottom_right"];
    let gameboardSquares = {} ;
    gameboardSquareListings.forEach(element => {

        individualSquare = tileMakerFunction(element)
        gameboardSquares[element] = individualSquare
    });

    player1 = {
        mark:"X",
        play: function(squareToOccupy){
            let currentSquare = gameboardSquares[squareToOccupy]
            if(currentSquare.mark != ""){
                console.log("that square is already occupied brotein shake")
                return
            }
            domSquare = document.querySelector("."+ squareToOccupy)
            currentSquare.mark ="X"
            domSquare.innerText = currentSquare.mark
            if(gameboardSquares.top_left.mark == "X" && gameboardSquares.top_middle.mark=="X"&& gameboardSquares.top_right.mark=="X" || gameboardSquares.middle_left.mark=="X" && gameboardSquares.middle_middle.mark=="X" && gameboardSquares.middle_right.mark=="X" || gameboardSquares.bottom_left.mark=="X" && gameboardSquares.bottom_middle.mark=="X" && gameboardSquares.bottom_right.mark == "X" || gameboardSquares.top_left.mark=="X" && gameboardSquares.middle_left.mark=="X" && gameboardSquares.bottom_left.mark=="X" || gameboardSquares.top_middle.mark=="X" && gameboardSquares.middle_middle.mark=="X" && gameboardSquares.bottom_middle.mark=="X"|| gameboardSquares.top_right.mark=="X"&& gameboardSquares.middle_right.mark=="X" && gameboardSquares.bottom_right.mark=="X" || gameboardSquares.top_left.mark=="X" && gameboardSquares.middle_middle.mark=="X" && gameboardSquares.bottom_right.mark=="X" || gameboardSquares.bottom_left.mark=="X"&& gameboardSquares.middle_middle.mark=="X"&& gameboardSquares.top_right.mark=="X"){
                console.log("dude with X wins ")

                return("Player with X wins")
            }
            if(Object.values(gameboardSquares).every( (element)=>{ if(!element.mark==""){ return true}}  )){
                console.log("THe game ends in a draw... there are no more squares to occupy")
                return
            }
        }

    }
    player2={
        mark:"O",
        play: function(squareToOccupy){
            let currentSquare = gameboardSquares[squareToOccupy] 
            if(currentSquare.mark != ""){
                console.log("that square is already occupied brotein shake")
                return
            }
            currentSquare.mark ="O"
            domSquare = document.querySelector("."+ squareToOccupy)
            domSquare.innerText =currentSquare.mark
            if(gameboardSquares.top_left.mark == "O" && gameboardSquares.top_middle.mark=="O"&& gameboardSquares.top_right.mark=="O" || gameboardSquares.middle_left.mark=="O" && gameboardSquares.middle_middle.mark=="O" && gameboardSquares.middle_right.mark=="O" || gameboardSquares.bottom_left.mark=="O" && gameboardSquares.bottom_middle.mark=="O" && gameboardSquares.bottom_right.mark == "O" || gameboardSquares.top_left.mark=="O" && gameboardSquares.middle_left.mark=="O" && gameboardSquares.bottom_left.mark=="O" || gameboardSquares.top_middle.mark=="O" && gameboardSquares.middle_middle.mark=="O" && gameboardSquares.bottom_middle.mark=="O"|| gameboardSquares.top_right.mark=="O"&& gameboardSquares.middle_right.mark=="O" && gameboardSquares.bottom_right.mark=="O" || gameboardSquares.top_left.mark=="O" && gameboardSquares.middle_middle.mark=="O" && gameboardSquares.bottom_right.mark=="O" || gameboardSquares.bottom_left.mark=="O"&& gameboardSquares.middle_middle.mark=="O"&& gameboardSquares.top_right.mark=="O"){
                console.log("dude with O wins ")
                return("Player with O wins")
            }
            if(Object.values(gameboardSquares).every( (element)=>{ if(!element.mark==""){ return true}}  )){
                console.log("THe game ends in a draw... there are no more squares to occupy")
                return 
            }
        }
    }
    return{ player1,player2, gameboardSquares, }

})()
gameboardDomHandler= (()=>{
    //number of wins
    player1Wins = 0
    player2Wins= 0 
    tallySpan = document.createElement("span")
    br = document.createElement("br")
    tallySpan.innerText = `Player 1 wins:${player1Wins} \n player 2 wins ${player2Wins} `
    body.append(tallySpan)
    //allow interactabiltiy with the webpage
    let oddOrEvenToDetermineTurn = 1
    domSquares = document.querySelectorAll(".grid *")
    domSquares.forEach(element => {
        element.addEventListener("click",e=>{
            if(oddOrEvenToDetermineTurn%2 == 0){
                returnedValue = player1.play(element.className);
                if(returnedValue=="Player with X wins"){
                    player1Wins +=1
                    tallySpan.innerText = `Player 1 wins:${player1Wins} \n player 2 wins ${player2Wins} `
                    //reset board after somebody wins
                    Object.values(gameboard.gameboardSquares).forEach((element,index)=>{
                    element.mark=""
                    domSquares[index].innerText = element.mark
                    })
                    //modal to show who wins
                    winDialog = document.querySelector("dialog")
                    winDialog.showModal()
                    textInsideDialog = document.querySelector("dialog div")
                    textInsideDialog.innerText = "X wins"
                    closeModal = document.querySelector(".closeModal")
                    closeModal.addEventListener("click",e=>{
                        winDialog.close()
                    })
                }
                oddOrEvenToDetermineTurn+=1
            }
            else{
                returnedValue = player2.play(element.className);
                if(returnedValue=="Player with O wins"){
                    //update tally
                    player2Wins +=1
                    tallySpan.innerText = `Player 1 wins:${player1Wins} \n player 2 wins ${player2Wins} `
                    //show a popup to say who won
                    //reset board after somebody wins
                    Object.values(gameboard.gameboardSquares).forEach((element,index)=>{
                        element.mark=""
                        domSquares[index].innerText = element.mark
                    })
                    //modal to show who wins
                    winDialog = document.querySelector("dialog")
                    winDialog.showModal()
                    textInsideDialog = document.querySelector("dialog div")
                    textInsideDialog.innerText = "O wins"
                    closeModal = document.querySelector(".closeModal")
                    closeModal.addEventListener("click",e=>{
                        winDialog.close()
                    })
                }
                oddOrEvenToDetermineTurn+=1
            }
        })

    });
    //Reset button
    resetButton = document.querySelector(".resetButton")
    resetButton.addEventListener("click",e=>{
        Object.values(gameboard.gameboardSquares).forEach((element,index)=>{
            element.mark=""
            domSquares[index].innerText = element.mark
        })
    })

})()

