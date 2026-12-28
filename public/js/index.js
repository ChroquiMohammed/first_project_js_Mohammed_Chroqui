class BankAccount {
  constructor(owner, password, email , balance) {
    this.owner = owner;
    this.password = password;
    this.email = email
    this.balance = balance;
    this.transaction = [];
  }
  deposit(amount) {
    if (amount > 0) {
      this.balance += amount;
      this.transaction.push("Deposit This " + amount);
      console.log("Deposit " + amount + ". New Balance " + this.balance);
    } else {
      console.log("Invalid Operation");
    }
  }


  withdraw(amount) {
    if (this.balance >= amount) {
      this.balance -= amount;
      this.transaction.push("Withdraw " + amount);
      Console.log("Withdraw " + amount + " New Balance " + this.balance);
    } else {
      console.log("Invalid Opération");
    }
  }


    static check_name(name_check) {
    let check_size = name_check.replaceAll(" ", "")
    while(check_size.length < 5){
        name_check = prompt("You Should Enter a name contain 5 caracters or equal")
        check_size = name_check.replaceAll(" ","")
    }
    let check_capitalize = name_check.trim() 
    check_capitalize = check_capitalize.charAt(0).toUpperCase() + check_capitalize.slice(1).toLowerCase();
    check_capitalize = check_capitalize.split("");
    for ( let  i = 1; i < check_capitalize.length; i++) {
      if (check_capitalize[i] == " ") {
        check_capitalize[i + 1] = check_capitalize[i + 1].toUpperCase()
        i++;
      } else {
        check_capitalize[i] = check_capitalize[i].toLowerCase();
      }
    }
     name_check = check_capitalize.join("");
     console.log(name_check);
     
  }



  get_balance() {
    return this.balance;
  }
  get_history() {
    for (i = 0; i > transaction.length; i++) console.log(transaction[i]);
  }
  get_info_about_owner() {
    console.log("Owner :" + this.owner + " , Balance : " + this.balance);
  }
}

accounts = [];
while (true) {
    user_Choice_Option = +prompt("Chose an Option Between Those :  [ 1 = Create account ] Or  [ 2 = Deposit Money] Or [ 3 = Withdraw] Or  [ 4 = Check Balance] Or [ 5 = Transaction History] Or [ 6 = List All Account] Or [0 = Exit] ");
  console.log("=======Welcome To Your Bank========");
  if (user_Choice_Option == 0) {
    console.log("Goodbye!");
    break;
  } else if (user_Choice_Option == 1) {
    nom = prompt("Enter Ur Name :")
    BankAccount.check_name(nom)
    age = +prompt("Enter Ur Age :")







    // password = prompt( "Enter An Password should coutain only letters in 5 caracters or more" );
    // balance = prompt("Enter Ur Balance : ");
    // account = new BankAccount(nom, password, balance);
    // accounts.push(account);


  } else if (user_Choice_Option == 2) {

  }
}

