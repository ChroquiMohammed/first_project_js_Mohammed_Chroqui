class BankAccount {
  constructor(nom, age , password, email , balance) {
    this.nom = nom;
    this.password = password;
    this.email = email
    this.balance = balance;
    this.age = age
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
      console.log("Withdraw " + amount + " New Balance " + this.balance);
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
     return name_check
     
  }
    static check_age(age_check){
        age_check = age_check.trim()
        while (age_check == "" || age_check.length != 2 || !/^[0-9]+$/.test(age_check)) {
        age_check = +prompt("Enter age with 2 numbers").trim()
    }
    return Number(age_check)
  }
    static check_password(password_check){
    while (password_check.includes(" ") || password_check.length < 7 || !/[@#\-+*\/]/.test(password_check) || /[^A-Za-z0-9@#\-+*\/]/.test(password_check)) {
    password_check = prompt("Enter password")
}
return password_check
  }
  static check_email(email_check) {
    
  while (email_check.includes(" ") || email_check.replaceAll(" ", "").length < 10 || email_check.split("@").length != 2  ) {
    email_check = prompt("Enter valid email")
}
return email_check.toLowerCase()




}
  get_balance() {
    return this.balance;
  }
  get_history() {
    for (i = 0; i > transaction.length; i++) console.log(transaction[i]);
  }
  get_info_about_owner() {
    for ( i = 0 ; i < accounts.length ; i++){
        console.log("Owner :" + this.owner + " , Balance : " + this.balance);
    }     
  }


}

accounts = [];
while (true) {
    user_Choice_Option = +prompt("Chose an Option Between Those :  [ 1 = Create account ] Or  [ 2 = Log In ] or [ 0 = Exit ] ");
  console.log("=======Welcome To Your Bank========");
  if (user_Choice_Option == 0) {
    console.log("Goodbye!");
    break;
  } else if (user_Choice_Option == 1) {
    nom = prompt("Enter Ur Name :")
    nom = BankAccount.check_name(nom)
    age = prompt("Enter Ur Age :")
    age = BankAccount.check_age(age)
    email = prompt("Enter Your Email : ")
    email = BankAccount.check_email(email)
    password = prompt("Enter An Password :")
    password =BankAccount.check_password(password)
    balance = +prompt("Enter Ur Balance : ");
    account = new BankAccount(nom, age, password, email , balance);
    accounts.push(account);

}
else if (user_Choice_Option == 2) {
    let login_email = prompt("Email")
    let login_password = prompt("Password")
    let current_account = accounts.find(account => account.email == login_email && account.password == login_password)
    if (current_account) {
        while(true){
            user_Choice_Task = +prompt("Chose an Option Between Those :[ 1 = Deposit Money] Or [ 2 = Withdraw] Or [ 3 = Check Balance] Or [ 4 = Transaction History]  Or [0 = Exit] ")
            if (user_Choice_Task == 0) {
                console.log("GoodBy!");
                break
            }
            else if (user_Choice_Task == 1){
                amount = +prompt("Enter an amount For deposit it in Your Account")
                current_account.deposit(amount)
            }
            else if (user_Choice_Task == 2){
                withdraw = +prompt("Enter an amount for withdraw it from Your Account")
                current_account.withdraw(amount)
            }
            else if (user_Choice_Task == 3){
                console.log(current_account.get_balance())
            }
            else if (user_Choice_Task == 4){
                current_account.get_info_about_owner()
                
            }
                
        }
    } else {
        console.log("Wrong email or password")
    }
}
}

console.table(accounts)