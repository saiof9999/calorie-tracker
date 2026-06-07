import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

export default function Page() {

  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Calorie Tracker</CardTitle>
        </CardHeader>
        <CardContent>
          <label>Food item</label> 
          <Input/>
          <label>Calories</label>
          <Input/>
        </CardContent>
        <Button>Add Item</Button>
      </Card>
    </div>
  )
}
