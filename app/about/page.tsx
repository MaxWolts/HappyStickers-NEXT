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
              Llevamos más de 5 años convirtiendo personajes, memes y frases en
              stickers. Cada uno se imprime a 10×10 en material resistente al
              agua, con tinta que no pierde color, y pasa un control de calidad
              antes de salir hacia ti.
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
