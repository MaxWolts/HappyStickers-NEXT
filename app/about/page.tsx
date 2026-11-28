import type { Metadata } from 'next'
import Image from 'next/image'
import Backdrop from '@components/Backdrop/Backdrop'
import CutoutLetters from '@components/CutoutLetters/CutoutLetters'
import DiagonalEntrance from '@components/motion/DiagonalEntrance'
import ParallaxStage from '@components/motion/ParallaxStage'
import ParallaxLayer from '@components/motion/ParallaxLayer'
import Tilt from '@components/motion/Tilt'
import { SkewCatalogLink } from '@components/SkewButton/SkewButton'
import image from '@images/about.png'
import styles from './styles.module.css'

const TITLE = 'Quiénes somos'

export const metadata: Metadata = {
  title: 'Nosotros',
}

const AboutPage = () => {
  return (
    <section className={styles.about}>
      <DiagonalEntrance>
        <ParallaxStage className={styles.stage}>
          <ParallaxLayer depth={1} className={styles.backdrop}>
            <Backdrop variant="about" layers={['panel']} sweep="entrance" />
            <Backdrop variant="about" layers={['slash']} sweep="entrance" />
          </ParallaxLayer>
          <ParallaxLayer depth={2} className={styles.backdrop}>
            <Backdrop variant="about" layers={['halftone']} sweep="entrance" />
          </ParallaxLayer>

          <div className={styles.copy}>
            <h1 className={styles.title}>
              <CutoutLetters text={TITLE} />
            </h1>
            <p className={styles.description} data-entrance-fade>
              Somos una tienda con una trayectoria de más de 5 años dedicándonos
              a hacer los stickers de mayor calidad del mercado. Todos nuestros
              productos utilizan los mejores materiales además de pasar por un
              estricto proceso de calidad.
            </p>
            <div data-entrance-fade>
              <SkewCatalogLink>Ver catálogo</SkewCatalogLink>
            </div>
          </div>

          <ParallaxLayer depth={3} className={styles.media}>
            <div className={styles.imageDrop} data-entrance-drop>
              <Tilt>
                <div className={styles.frame}>
                  <Image
                    src={image}
                    alt="Stickers de muestra"
                    sizes="(min-width: 960px) 300px, 60vw"
                    className={styles.image}
                    preload
                  />
                </div>
              </Tilt>
            </div>
          </ParallaxLayer>
        </ParallaxStage>
      </DiagonalEntrance>
    </section>
  )
}

export default AboutPage
