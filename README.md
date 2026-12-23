# Garage Guardian

A private, responsive car maintenance tracker. Record multiple cars and service visits, set maintenance schedules from an owner's manual, see what is due, review the full cost of ownership, and import or export records as CSV. VIN lookup, automatic manufacturer schedules, and native apps are future work.

## Features

- **Vehicles** in miles or kilometers, with optional license plates, archiving, and make/model suggestions. See [vehicles](docs/vehicles.md).
- **Maintenance schedules** driven by repeat intervals, with persisted first due points. See [maintenance schedules](docs/maintenance-schedules.md).
- **Fuel log** with per-fill-up gallons or liters, fuel economy (MPG or L/100 km) and its trend, CSV export, and fill-up odometers that keep distance reminders current. See [fuel log](docs/fuel.md).
- **Other costs** such as insurance and registration, with renewal reminders. Reports cover service, fuel, and other costs, with cost per mile or kilometer. See [other costs](docs/costs.md).
- **CSV import** of service visits, fill-ups, and other costs from spreadsheets or the app's own exports, with column matching in English and Spanish, a preview of problems and duplicates, and nothing saved until confirmed. See [CSV import](docs/csv-import.md).
- **Receipts** in USD, MXN, or CAD, with home-currency reports and offline receipt retry. See [multi-currency](docs/multi-currency.md).
- **Guest mode and accounts**: use everything without signing in, then transfer to a private cloud account on signup. Accounts can be permanently deleted with all of their data. See [deployment](docs/deployment.md#guest-data-and-signup) and [account management](docs/account-management.md).
- **Weekly email reminders** (opt-in) alongside in-app due reminders. See [account reminders](docs/account-reminders.md).
- **English and Spanish** throughout. See [languages](docs/languages.md).
- **Protected forms**: forms protect unsaved work, uploads report their current stage, and saves/deletes provide accessible confirmations. See [interaction states](docs/interaction-states.md).
- **Bookmarkable screens** with keyboard and mobile-friendly navigation. See [navigation](docs/navigation.md).
- **Private feedback** (optional), sent to Linear. See [feedback](docs/feedback.md).

## Run locally

Use Node.js 22 and pnpm 12.29.0, pinned in `package.json`.

```powershell
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:3000`. Without environment variables the app runs in browser-only **local prototype mode**. To enable accounts and private cloud sync with Supabase and Vercel, follow [deployment](docs/deployment.md).

## Documentation

The [documentation index](docs/README.md) lists every setup, feature, and contributor guide. Start with [contributing](docs/contributing.md) for project layout and checks.

## License

MIT — see [LICENSE](LICENSE).
