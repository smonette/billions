document.addEventListener("DOMContentLoaded", function() {
  let button = document.getElementById("calculate");
  var billionaireList = document.getElementById("billionaire-list");

  function getBillionaireName() {
    if (billionaireList.selectedIndex == -1) return null;
    return billionaireList.options[billionaireList.selectedIndex].text;
  }

  button.onclick = function(event) {
    event.preventDefault();
    let worth = billionaireList.value;
    let name = getBillionaireName();
    calculate(worth, name);
  };

  function calculate(worth, name) {
    let totalWorth = worth * 1000000;
    let prettyWorth = parseFloat(totalWorth).toLocaleString("en");   
    let excess1, excess2, excess1Tax, excess2Tax, medicareTax, areTaxed

    /* 
      How many dollars in excess of $50 million do they have? (Taxed at 2%)
    */

    if(totalWorth > 50000000) {
      excess1 = totalWorth - 50000000;
      excess1Tax = excess1 * 0.02;
      areTaxed = `Their current net worth is $${prettyWorth}.`
    } else {
      excess1Tax = 0;
      areTaxed = `They are below the $50 million minimum threshold.`
    }
    
    
    /* 
      How many dollars in excess of $1 billion do they have? (Taxed at 1%, for a total of 3%)
      https://elizabethwarren.com/ultra-millionaire-tax/
     
      With the Medicare for All plan, these excess dollars are taxed double for 6% total
      https://www.cnbc.com/2019/11/01/elizabeth-warren-would-double-billionaire-wealth-tax-for-medicare-for-all-plan.html

    */
    if(totalWorth > 1000000000) {
      excess2 = totalWorth - 1000000000
      excess2Tax = excess2 * 0.01
     
      medicareTax = excess2 * 0.04
      
    } else {
      excess2Tax = 0;
      medicareTax = 0;
    }

    let prettyTaxWithoutMedicare = parseFloat(excess1Tax + excess2Tax).toLocaleString("en");
    let prettyMedicareTax = parseFloat(excess1Tax + medicareTax).toLocaleString("en");

    document.getElementById(
      "final-output"
    ).innerHTML = `<p>${name} would pay <b>$${prettyMedicareTax}</b> in Ultra-Millionaire taxes that would help provide Medicare for All Americans.</p>
                   <p>${areTaxed}</p>`;
  }
});

/*
    ____                 _      _    _         ____  _         _______        _
   |  _ \               | |    | |  | |       |  _ \(_)       |__   __|      | |
   | |_) |_ __ ___  __ _| | __ | |  | |_ __   | |_) |_  __ _     | | ___  ___| |__
   |  _ <| '__/ _ \/ _` | |/ / | |  | | '_ \  |  _ <| |/ _` |    | |/ _ \/ __| '_ \
   | |_) | | |  __/ (_| |   <  | |__| | |_) | | |_) | | (_| |    | |  __/ (__| | | |
   |____/|_|  \___|\__,_|_|\_\  \____/| .__/  |____/|_|\__, |    |_|\___|\___|_| |_|
                                     | |                __/ |
                                     |_|               |___/

 */


/*  
   Explanation of how the Ultra-Millionaire Tax works
   
   https://elizabethwarren.com/ultra-millionaire-tax/
   
   🚨🚨🚨 THESE EXAMPLES ARE NOT UPDATED FOR MEDICARE FOR ALL 🚨🚨🚨
   https://www.cnbc.com/2019/11/01/elizabeth-warren-would-double-billionaire-wealth-tax-for-medicare-for-all-plan.html

   
   - Zero additional tax on any household with a net worth of less than $50 million (99.9% of American households)
    - 2% annual tax on household net worth between $50 million and $1 billion
    - 1% annual Billionaire Surtax (3% tax overall) on household net worth above $1 billion 
    
    EXAMPLES
    Married couple with household net worth of $100,000—the median level in the United States
    Pays zero tax because they are below the $50 million threshold

    Married couple with a primary and vacation residence and substantial retirement savings for a household net worth of $20 million
    Pays zero tax because they are below the $50 million threshold

    Extremely successful small business owner of a $30 million business as well as additional assets for a household net worth of $40 million
    Pays zero tax because they are below the $50 million threshold

    Hedge fund manager with a net worth of $500 million
    Pays a 2% tax on the $450 million in net worth above the $50 million threshold, producing a total annual liability of $9 million

    Heir with a net worth of $20 billion
    Pays a 2% tax on the $950 million between $50 million and $1 billion, and a 3% tax on the remaining $19 billion, for a total annual liability of $589 million.

*/
