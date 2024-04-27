import React from 'react'
import {getFeatureDataByPid} from '@api/feature'

// export function useForceUpdate(): () => void {
//   const [value, setValue] = React.useState(0)
//
//   return () => setValue(value + 1)
// }

export function useCtlAttribute(pid?: string | undefined) {
  const [productId, setProductId] = React.useState<string | undefined>(pid)
  const [attribute, setAttribute] = React.useState<any>({})

  React.useEffect(() => {

    if (productId === undefined) return

    function extractAttr(feats: FeatureDefModel[]) {
      const attr: { [key: string]: Partial<FeatureDefModel> } = {}
      feats.forEach(({identifier, name, dataType, dataSpecs, dataSpecsList}) => {
        attr[identifier] = {name, dataType, dataSpecs, dataSpecsList}
      })

      setAttribute(attr)
    }

    getFeatureDataByPid(productId).then(res => {
      extractAttr(res.data)
    }, reason => {
      setAttribute({})
    })
  }, [productId])

  return [attribute, setProductId]
}