use serde::{Serialize, Deserialize};
use chrono::Utc;
use std::collections::HashMap;

#[derive(Serialize, Deserialize, Debug)]
struct CurrencyConverterRequestResult {
    amount: f64,
    base: String,
    date: String,
    rates: HashMap<String, f64>,
}

#[derive(Serialize, Deserialize, Debug)]
struct CurrencyConverterRequest {
    source_currency: String,
    target_currency: String,
    amount: f64,
}

#[tauri::command]
async fn currency_converter(params: CurrencyConverterRequest) -> Result<String, String> {
    
    let data_utc = Utc::now().format("%Y-%m-%d").to_string();
    
    let url = format!(
        "https://api.frankfurter.dev/v1/{}?base={}&symbols={}", 
        data_utc,
        params.source_currency, 
        params.target_currency,
    );

    let res: CurrencyConverterRequestResult = match request_factory(&url).await{
        Ok(res) => res,
        Err(e) => {
            print!("Error from api request: {}", e);
            Err(String::from("error"))?
        },
    };

    let converted_amount = match converter(&params, &res).await{
        Ok(converted_amount) => converted_amount,
        Err(e) => {
            print!("Error from converter: {}", e);
            Err(String::from("error"))?
        },
    };

    let converted_amount_str = f64::to_string(&converted_amount).replace('.', ",");

    println!("currency_converter: {}", converted_amount_str);

    Ok(converted_amount_str)
}

async fn request_factory(url: &String) -> Result<CurrencyConverterRequestResult, String> {
    
    let res = reqwest::get(url)
    .await
    .map_err(|e| e.to_string())?
    .json::<CurrencyConverterRequestResult>()
    .await
    .map_err(|e| e.to_string())?;

    println!("request_factory: {:#?}", res);

    Ok(res)
}

async fn converter(req: &CurrencyConverterRequest, res: &CurrencyConverterRequestResult) -> Result<f64, String> {

    let mut rates = 0.0;

    if let Some((_, value)) = res.rates.iter().next() {
        rates = *value;
    } else {
        println!("converter: HashMap está vazio");
    }

    let amount: f64 = req.amount;
    let converted_amount = (amount * rates * 100.0).round() / 100.0;

    println!("converter: {}", converted_amount);

    Ok(converted_amount)
}


#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![currency_converter])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
