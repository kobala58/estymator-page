import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function ShadcnTest() {
  return (
    <div className="min-h-screen p-8 bg-background">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-foreground">Shadcn/UI Test</h1>
          <p className="text-muted-foreground">Testing custom color palette integration</p>
        </div>

        {/* Color Palettes */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">Custom Color Palettes</h2>

          {/* Navy Palette */}
          <div className="space-y-2">
            <h3 className="text-lg font-medium">Navy (Oxford/Tanzanite)</h3>
            <div className="grid grid-cols-11 gap-2">
              <div className="bg-navy-50 h-20 rounded flex items-end p-2 text-xs">50</div>
              <div className="bg-navy-100 h-20 rounded flex items-end p-2 text-xs">100</div>
              <div className="bg-navy-200 h-20 rounded flex items-end p-2 text-xs">200</div>
              <div className="bg-navy-300 h-20 rounded flex items-end p-2 text-xs">300</div>
              <div className="bg-navy-400 h-20 rounded flex items-end p-2 text-xs text-white">400</div>
              <div className="bg-navy-500 h-20 rounded flex items-end p-2 text-xs text-white">500</div>
              <div className="bg-navy-600 h-20 rounded flex items-end p-2 text-xs text-white">600</div>
              <div className="bg-navy-700 h-20 rounded flex items-end p-2 text-xs text-white">700</div>
              <div className="bg-navy-800 h-20 rounded flex items-end p-2 text-xs text-white">800</div>
              <div className="bg-navy-900 h-20 rounded flex items-end p-2 text-xs text-white">900</div>
              <div className="bg-navy-950 h-20 rounded flex items-end p-2 text-xs text-white">950</div>
            </div>
          </div>

          {/* Sand Palette */}
          <div className="space-y-2">
            <h3 className="text-lg font-medium">Sand (Cinnamon Tea)</h3>
            <div className="grid grid-cols-11 gap-2">
              <div className="bg-sand-50 h-20 rounded flex items-end p-2 text-xs border">50</div>
              <div className="bg-sand-100 h-20 rounded flex items-end p-2 text-xs">100</div>
              <div className="bg-sand-200 h-20 rounded flex items-end p-2 text-xs">200</div>
              <div className="bg-sand-300 h-20 rounded flex items-end p-2 text-xs">300</div>
              <div className="bg-sand-400 h-20 rounded flex items-end p-2 text-xs">400</div>
              <div className="bg-sand-500 h-20 rounded flex items-end p-2 text-xs">500</div>
              <div className="bg-sand-600 h-20 rounded flex items-end p-2 text-xs">600</div>
              <div className="bg-sand-700 h-20 rounded flex items-end p-2 text-xs text-white">700</div>
              <div className="bg-sand-800 h-20 rounded flex items-end p-2 text-xs text-white">800</div>
              <div className="bg-sand-900 h-20 rounded flex items-end p-2 text-xs text-white">900</div>
              <div className="bg-sand-950 h-20 rounded flex items-end p-2 text-xs text-white">950</div>
            </div>
          </div>

          {/* Terra Palette */}
          <div className="space-y-2">
            <h3 className="text-lg font-medium">Terra (Ceramic Glaze)</h3>
            <div className="grid grid-cols-11 gap-2">
              <div className="bg-terra-50 h-20 rounded flex items-end p-2 text-xs border">50</div>
              <div className="bg-terra-100 h-20 rounded flex items-end p-2 text-xs">100</div>
              <div className="bg-terra-200 h-20 rounded flex items-end p-2 text-xs">200</div>
              <div className="bg-terra-300 h-20 rounded flex items-end p-2 text-xs">300</div>
              <div className="bg-terra-400 h-20 rounded flex items-end p-2 text-xs">400</div>
              <div className="bg-terra-500 h-20 rounded flex items-end p-2 text-xs">500</div>
              <div className="bg-terra-600 h-20 rounded flex items-end p-2 text-xs">600</div>
              <div className="bg-terra-700 h-20 rounded flex items-end p-2 text-xs text-white">700</div>
              <div className="bg-terra-800 h-20 rounded flex items-end p-2 text-xs text-white">800</div>
              <div className="bg-terra-900 h-20 rounded flex items-end p-2 text-xs text-white">900</div>
              <div className="bg-terra-950 h-20 rounded flex items-end p-2 text-xs text-white">950</div>
            </div>
          </div>

          {/* Brick Palette */}
          <div className="space-y-2">
            <h3 className="text-lg font-medium">Brick (Red Accent)</h3>
            <div className="grid grid-cols-11 gap-2">
              <div className="bg-brick-50 h-20 rounded flex items-end p-2 text-xs border">50</div>
              <div className="bg-brick-100 h-20 rounded flex items-end p-2 text-xs">100</div>
              <div className="bg-brick-200 h-20 rounded flex items-end p-2 text-xs">200</div>
              <div className="bg-brick-300 h-20 rounded flex items-end p-2 text-xs">300</div>
              <div className="bg-brick-400 h-20 rounded flex items-end p-2 text-xs text-white">400</div>
              <div className="bg-brick-500 h-20 rounded flex items-end p-2 text-xs text-white">500</div>
              <div className="bg-brick-600 h-20 rounded flex items-end p-2 text-xs text-white">600</div>
              <div className="bg-brick-700 h-20 rounded flex items-end p-2 text-xs text-white">700</div>
              <div className="bg-brick-800 h-20 rounded flex items-end p-2 text-xs text-white">800</div>
              <div className="bg-brick-900 h-20 rounded flex items-end p-2 text-xs text-white">900</div>
              <div className="bg-brick-950 h-20 rounded flex items-end p-2 text-xs text-white">950</div>
            </div>
          </div>
        </div>

        {/* Shadcn Components */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">Shadcn Components</h2>

          {/* Buttons */}
          <Card>
            <CardHeader>
              <CardTitle>Buttons</CardTitle>
              <CardDescription>Different button variants with custom colors</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-4">
              <Button>Default</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>

              {/* Custom color buttons */}
              <Button className="bg-navy-500 hover:bg-navy-600">Navy</Button>
              <Button className="bg-sand-500 hover:bg-sand-600 text-foreground">Sand</Button>
              <Button className="bg-terra-500 hover:bg-terra-600">Terra</Button>
              <Button className="bg-brick-500 hover:bg-brick-600">Brick</Button>
            </CardContent>
          </Card>

          {/* Form */}
          <Card>
            <CardHeader>
              <CardTitle>Form Elements</CardTitle>
              <CardDescription>Input fields with labels</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="Enter your email" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" placeholder="Enter your password" />
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full">Submit</Button>
            </CardFooter>
          </Card>


          {/* Cards with different colors */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="border-navy-500 border-2">
              <CardHeader>
                <CardTitle className="text-navy-500">Navy Card</CardTitle>
                <CardDescription>Using navy color scheme</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm">This card uses the navy palette for borders and text.</p>
              </CardContent>
            </Card>

            <Card className="bg-sand-100 border-sand-500">
              <CardHeader>
                <CardTitle className="text-sand-800">Sand Card</CardTitle>
                <CardDescription>Using sand color scheme</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-sand-700">This card uses the sand palette for background.</p>
              </CardContent>
            </Card>

            <Card className="bg-terra-100 border-terra-500">
              <CardHeader>
                <CardTitle className="text-terra-800">Terra Card</CardTitle>
                <CardDescription>Using terra color scheme</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-terra-700">This card uses the terra palette for background.</p>
              </CardContent>
            </Card>

            <Card className="bg-brick-100 border-brick-500">
              <CardHeader>
                <CardTitle className="text-brick-700">Brick Card</CardTitle>
                <CardDescription>Using brick color scheme</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-brick-600">This card uses the brick palette for background.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
