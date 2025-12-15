# Shadcn/UI Setup - Kompletny

## Zainstalowane komponenty

- **Button** - `/src/components/ui/button.tsx`
- **Card** - `/src/components/ui/card.tsx`
- **Input** - `/src/components/ui/input.tsx`
- **Label** - `/src/components/ui/label.tsx`

## Dostępne palety kolorów

Wszystkie palety są dostępne w Tailwind CSS:

### Navy (Oxford/Tanzanite)
```tsx
className="bg-navy-500"  // #114A6B
className="text-navy-700"
className="border-navy-300"
```
Odcienie: 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950

### Sand (Cinnamon Tea)
```tsx
className="bg-sand-500"  // #DEC0AD
className="text-sand-600"
```
Odcienie: 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950

### Terra (Ceramic Glaze)
```tsx
className="bg-terra-500"  // #E8A784
className="text-terra-700"
```
Odcienie: 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950

### Brick (Red Accent)
```tsx
className="bg-brick-500"  // #B32216
className="text-brick-600"
```
Odcienie: 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950

## Zmienne Shadcn

Skonfigurowane zmienne CSS dla komponentów shadcn:

- `--primary` - Navy 500 (#114A6B)
- `--secondary` - Sand 500 (#DEC0AD)
- `--accent` - Terra 500 (#E8A784)
- `--destructive` - Brick 500 (#B32216)

## Przykłady użycia

### Przyciski
```tsx
import { Button } from "@/components/ui/button"

<Button>Default</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>

// Z custom kolorami
<Button className="bg-navy-500 hover:bg-navy-600">Navy</Button>
<Button className="bg-terra-500 hover:bg-terra-600">Terra</Button>
```

### Karty
```tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

<Card>
  <CardHeader>
    <CardTitle>Tytuł</CardTitle>
    <CardDescription>Opis</CardDescription>
  </CardHeader>
  <CardContent>
    Zawartość karty
  </CardContent>
</Card>

// Z custom kolorami
<Card className="bg-sand-100 border-sand-500">
  <CardHeader>
    <CardTitle className="text-sand-800">Sand Card</CardTitle>
  </CardHeader>
</Card>
```

### Formularze
```tsx
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

<div className="space-y-2">
  <Label htmlFor="email">Email</Label>
  <Input id="email" type="email" placeholder="Wpisz email" />
</div>
```

## Utility helper

```tsx
import { cn } from "@/lib/utils"

// Łączy klasy Tailwind z class-variance-authority
<div className={cn("base-class", condition && "conditional-class")} />
```

## Test Page

Komponent testowy znajduje się w `/src/components/ShadcnTest.tsx`

Wyświetla:
- Wszystkie 4 palety kolorów z pełnymi odcieniami
- Przykłady wszystkich komponentów
- Różne warianty przycisków
- Przykłady formularzy
- Karty z custom kolorami

## Uruchomienie

```bash
npm run dev
```

Otwórz http://localhost:5173 aby zobaczyć test page.
