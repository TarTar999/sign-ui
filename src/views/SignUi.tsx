"use client"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RotateCcw } from "lucide-react"
import SignatureCanvas from "react-signature-canvas"
import React, { useRef } from "react"

export default function SignUi() {
  const sigCanvasRef = useRef<SignatureCanvas>(null)

  const handleClear = () => {
    sigCanvasRef.current?.clear()
  }

  const handleValidate = () => {
    if (sigCanvasRef.current?.isEmpty()) {
      alert("Veuillez signer avant de valider.")
      return
    }
    const signatureData = sigCanvasRef.current
      ?.getTrimmedCanvas()
      .toDataURL("image/png")
    console.log("Signature validée :", signatureData)
    alert("Signature enregistrée ✅")
  }

  return (
    <Card className="w-[600px]">
      <CardHeader>
        <CardTitle>Contrat d’Engagement</CardTitle>
        <CardDescription>
          Veuillez lire attentivement avant de signer
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-justify text-sm leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis
          scelerisque ipsum ut mauris pharetra, et fermentum augue sagittis.
          Integer viverra, ipsum sit amet feugiat tincidunt, magna sapien
          tristique urna, vitae cursus erat odio eu tortor. Vivamus sagittis
          vestibulum nisl, nec suscipit neque gravida vitae. Curabitur a lectus
          et mi tincidunt rhoncus at eu erat. Quisque a sodales lorem. Nullam
          commodo mi a viverra pellentesque. Donec tristique turpis a justo
          interdum, sit amet pulvinar ligula ultricies.
        </p>

        <p className="text-justify text-sm leading-relaxed">
          Suspendisse ut turpis non arcu efficitur commodo. Sed sed lorem
          vehicula, commodo dui eu, ultrices erat. Fusce posuere lacus non
          maximus volutpat. Nam pretium, ex nec venenatis porttitor, metus nulla
          mattis lorem, sed pulvinar velit augue sed est. Etiam euismod odio non
          mauris ultricies, ut ultrices mi faucibus.
        </p>
      </CardContent>

      <CardFooter className="flex flex-col items-start space-y-3">
        <div className="relative w-full">
          <span className="text-sm font-medium">Signature :</span>
          <div className="relative mt-2 border rounded-md">
            <SignatureCanvas
              ref={sigCanvasRef}
              penColor="black"
              canvasProps={{
                width: 500,
                height: 150,
                className: "sigCanvas rounded-md",
              }}
            />

            {/* Bouton circulaire dans la zone */}
            <Button
              size="icon"
              variant="secondary"
              onClick={handleClear}
              className="absolute top-2 right-2 rounded-full shadow-md"
            >
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="flex w-full justify-end gap-2">
          <Button onClick={handleValidate}>Valider</Button>
        </div>
      </CardFooter>
    </Card>
  )
}
