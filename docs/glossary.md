# Glossary

The terms used in AVHBS, in its code and in its documentation.
Several of them mean something narrower than in everyday language; **account** and **user** in particular are different things.
Terms that the till shows have their German equivalent in brackets, marked `de`.

- **Account** (de: Konto): The account of a person who orders at a till.
  It has a balance and a maximum debt, belongs to an account category and can be disabled; it is never deleted ([ADR 0004](adr/0004-traceable-bookings.md)).
  Not the same as a user: an account stands for a person who orders, a user logs in to manage AVHBS.
- **Balance** (de: Kontostand): The money on an account, in cents ([ADR 0005](adr/0005-money-as-integer-cents.md)).
  It changes only together with a recorded order or top-up ([ADR 0004](adr/0004-traceable-bookings.md)).
- **Booking** (de: Buchung): Recording the cart at a till: it creates one order per selected account and changes their balances.
  A booking is a step, not a stored record; what is stored are the orders.
- **Cancellation** (de: Storno): An order that reverses an earlier order and refers to it.
  The original order stays unchanged ([ADR 0004](adr/0004-traceable-bookings.md)).
- **Card reader** (de: Kartenlesegerät): A device at a location that takes card payments; one per location.
- **Cart** (de: Warenkorb): The products picked at a till for one or more accounts, before they are booked.
  Each account has its own quantity of each product.
- **Category** (de: Kategorie): A way to group accounts or products.
  A category is either an account category or a product category.
- **Client:** The WebSocket connection of a till, identified by its client ID, which is the till's name.
  Not a customer.
- **Favorite:** A product that an account orders often, with a count of how often.
- **GoBD** (Grundsätze zur ordnungsmäßigen Führung und Aufbewahrung von Büchern, Aufzeichnungen und Unterlagen in elektronischer Form sowie zum Datenzugriff): The German principles for proper bookkeeping in electronic form.
  Among other things, nothing booked may disappear or change without a trace.
- **KassenSichV** (Kassensicherungsverordnung): The German regulation on the security of electronic cash registers; it requires a TSE.
- **Location** (de: Standort): The physical place where a till stands.
- **Maximum debt** (de: Schuldengrenze): How far an account's balance may go below zero.
- **Menu** (de: Karte): The list of products and prices that a till shows to customers on a display, for its location.
- **Order** (de: Bestellung): One account's purchase in one go, made up of order items.
  Its payment method says whether it is charged to the account or paid in cash or by card; if it is charged to the account, the balance changes by its total.
- **Order item** (de: Bestellposition): A product in an order, with its quantity and the product's price at the time of the order.
- **Organization** (de: Organisation): The association or other organization that runs AVHBS.
  Its name and logo appear on the home page and on receipts.
- **Payment method** (de: Zahlungsart): How an order is paid: charged to the account, in cash or by card.
- **Permission:** Something a user may do, such as booking; a role grants or denies it.
- **Product group** (de: Produktgruppe): A group of products.
  Product groups arrange the products on the till and on the menu, and can be nested.
- **Product visibility** (de: Produktsichtbarkeit): A rule that decides which products a till shows, depending on its location and the account category.
- **Receipt** (de: Beleg, also Kassenbon): The document for an order, handed to the customer on paper or as a QR code.
  It is part of the fiscal record and always in German.
- **Role:** A set of permissions that a user has.
- **Settings** (de: Einstellungen): Key-value configuration, kept in three groups: frontend, payment and email.
  A till's own name and location are not settings.
- **Sewobe:** External software for managing the members of an organization ([sewobe.de](https://www.sewobe.de/)).
  An organization that uses it can link its members to AVHBS accounts; AVHBS works without it.
- **Till** (de: Kasse): AVHBS running in a browser on some device (PC, tablet, phone), where orders are booked.
  It has a name and stands at a location.
  Not a physical cash register or cash drawer.
- **Top-up** (de: Aufladung): Money paid onto an account, also to settle a debt.
- **Transaction:** In the fiscal sense (KassenSichV), a recorded business event such as an order or a top-up, signed by the TSE.
  A database transaction is always called "database transaction".
- **TSE** (technische Sicherheitseinrichtung): The certified technical security device that signs every transaction under the KassenSichV.
- **User:** Someone who logs in to manage AVHBS, with a role.
- **VAT** (de: MwSt.): Value added tax.
  A VAT rate is stored as a percentage (for example 19) and assigned to products; prices include VAT, and the VAT amount of an order is computed from them.
