import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function DemoInfo() {
  return (
    <Card className="mb-6 border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950">
      <CardHeader>
        <CardTitle className="text-blue-800 dark:text-blue-200 flex items-center gap-2">
          🚀 Demo - Sistema de Autenticación
        </CardTitle>
      </CardHeader>
      <CardContent className="text-blue-700 dark:text-blue-300">
        <p className="mb-3">
          Esta tienda permite navegar y ver productos sin autenticación, pero requiere login para comprar.
        </p>
        <div className="space-y-2">
          <p className="font-semibold">Usuarios de prueba:</p>
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="bg-white dark:bg-gray-800">
              admin@test.com
            </Badge>
            <Badge variant="outline" className="bg-white dark:bg-gray-800">
              user@test.com
            </Badge>
          </div>
          <p className="text-sm mt-2">
            Contraseña: cualquier texto (es solo una demo)
          </p>
        </div>
      </CardContent>
    </Card>
  )
}