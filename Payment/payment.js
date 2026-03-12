new Vue({
  el: "#app",
  data() {
    return {
      currentCardBackground: Math.floor(Math.random()* 25 + 1), 
      cardName: "",
      cardNumber: "",
      cardMonth: "",
      cardYear: "",
      cardCvv: "",
      minCardYear: new Date().getFullYear(),
      amexCardMask: "#### ###### #####",
      otherCardMask: "#### #### #### ####",
      cardNumberTemp: "",
      isCardFlipped: false,
      focusElementStyle: null,
      isInputFocused: false
    };
  },
  mounted() {
    this.cardNumberTemp = this.otherCardMask;
    document.getElementById("cardNumber").focus();
  },
  computed: {
    getCardType () {
      let number = this.cardNumber;
      let re = new RegExp("^4");
      if (number.match(re) != null) return "visa";

      re = new RegExp("^(34|37)");
      if (number.match(re) != null) return "amex";

      re = new RegExp("^5[1-5]");
      if (number.match(re) != null) return "mastercard";

      re = new RegExp("^6011");
      if (number.match(re) != null) return "discover";
      
      re = new RegExp('^9792')
      if (number.match(re) != null) return 'troy'

      return "visa"; // default type
    },
		generateCardNumberMask () {
			return this.getCardType === "amex" ? this.amexCardMask : this.otherCardMask;
    },
    minCardMonth () {
      if (this.cardYear === this.minCardYear) return new Date().getMonth() + 1;
      return 1;
    }
  },
  watch: {
    cardYear () {
      if (this.cardMonth < this.minCardMonth) {
        this.cardMonth = "";
      }
    }
  },
  methods: {
    flipCard (status) {
      this.isCardFlipped = status;
    },
    focusInput (e) {
      this.isInputFocused = true;
      let targetRef = e.target.dataset.ref;
      let target = this.$refs[targetRef];
      this.focusElementStyle = {
        width: `${target.offsetWidth}px`,
        height: `${target.offsetHeight}px`,
        transform: `translateX(${target.offsetLeft}px) translateY(${target.offsetTop}px)`
      }
    },
    blurInput() {
      let vm = this;
      setTimeout(() => {
        if (!vm.isInputFocused) {
          vm.focusElementStyle = null;
        }
      }, 300);
      vm.isInputFocused = false;
    }
  }
});
const saveBtn = document.getElementById("saveCardBtn");
const savedCardsDiv = document.getElementById("savedCards");

function loadSavedCards(){
  savedCardsDiv.innerHTML = "";
  const cards = JSON.parse(localStorage.getItem("savedCards")) || [];

  cards.forEach((card,index)=>{
    const div = document.createElement("div");
    div.className = "saved-card";

    div.innerHTML = `
      <span>${card.name} •••• ${card.number.slice(-4)}</span>
      <button class="use-card" onclick="useCard(${index})">Use</button>
    `;

    savedCardsDiv.appendChild(div);
  });
}

saveBtn.addEventListener("click", function(){

  const cardNumber = document.getElementById("cardNumber").value;
  const cardName = document.getElementById("cardName").value;

  if(cardNumber === "" || cardName === "") return;

  const cards = JSON.parse(localStorage.getItem("savedCards")) || [];

  cards.push({
    number: cardNumber,
    name: cardName
  });

  localStorage.setItem("savedCards", JSON.stringify(cards));

  loadSavedCards();
});

function useCard(index){
  const cards = JSON.parse(localStorage.getItem("savedCards"));
  const card = cards[index];

  document.getElementById("cardNumber").value = card.number;
  document.getElementById("cardName").value = card.name;
}

loadSavedCards();