## ADDED Requirements

### Requirement: ETF quote from Tradegate
The page SHALL take the price and the percentages of the All-World ETF only from Tradegate BSX in EUR.

#### Scenario: onvista delivers another exchange
- **WHEN** the snapshot belongs to another exchange
- **THEN** the ETF tile shows an error and no price

### Requirement: Source of each price
Each tile SHALL show the source of its price, also while loading and after an error.

#### Scenario: Index tile
- **WHEN** an index quote is loaded
- **THEN** the tile shows the market name of the quote and "onvista"
