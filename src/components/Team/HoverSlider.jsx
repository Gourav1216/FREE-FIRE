import * as React from "react"
import { MotionConfig, motion } from "motion/react"
import { cn } from "@/lib/utils"

function splitText(text) {
  const words = text.split(" ").map((word) => word.concat(" "))
  const characters = words.map((word) => word.split("")).flat(1)
  return { words, characters }
}

const HoverSliderContext = React.createContext(undefined)

function useHoverSliderContext() {
  const context = React.useContext(HoverSliderContext)
  if (context === undefined) {
    throw new Error("useHoverSliderContext must be used within a HoverSliderProvider")
  }
  return context
}

export const HoverSlider = React.forwardRef(
  ({ children, className, activeSlide: controlledActive, onSlideChange, ...props }, ref) => {
    const [internalActive, setInternalActive] = React.useState(0)
    const activeSlide = controlledActive !== undefined ? controlledActive : internalActive
    const changeSlide = React.useCallback(
      (index) => {
        if (onSlideChange) onSlideChange(index)
        else setInternalActive(index)
      },
      [onSlideChange]
    )
    return (
      <HoverSliderContext.Provider value={{ activeSlide, changeSlide }}>
        <div className={className} ref={ref}>{children}</div>
      </HoverSliderContext.Provider>
    )
  }
)
HoverSlider.displayName = "HoverSlider"

export const TextStaggerHover = React.forwardRef(
  ({ text, index, children, className, ...props }, ref) => {
    const { activeSlide } = useHoverSliderContext()
    const { characters } = React.useMemo(() => splitText(text), [text])
    const isActive = activeSlide === index
    return (
      <span
        className={cn("relative inline-block origin-bottom overflow-hidden", className)}
        {...props}
        ref={ref}
      >
        <MotionConfig
          transition={{
            duration: 0.28,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
        >
          {characters.map((char, i) => (
            <span key={`${char}-${i}`} className="relative inline-block overflow-hidden">
              <motion.span
                className="inline-block opacity-25"
                transition={{ delay: i * 0.015 }}
                initial={{ y: "0%" }}
                animate={isActive ? { y: "-110%" } : { y: "0%" }}
              >
                {char}
                {char === " " && i < characters.length - 1 && <>&nbsp;</>}
              </motion.span>

              <motion.span
                className="absolute left-0 top-0 inline-block opacity-100"
                transition={{ delay: i * 0.015 }}
                initial={{ y: "110%" }}
                animate={isActive ? { y: "0%" } : { y: "110%" }}
              >
                {char}
              </motion.span>
            </span>
          ))}
        </MotionConfig>
      </span>
    )
  }
)
TextStaggerHover.displayName = "TextStaggerHover"

export const clipPathVariants = {
  visible: {
    clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
    opacity: 1,
  },
  hidden: {
    clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0px)",
    opacity: 0,
  },
}

export const HoverSliderImageWrap = React.forwardRef(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "grid overflow-hidden [&>*]:col-start-1 [&>*]:col-end-1 [&>*]:row-start-1 [&>*]:row-end-1 [&>*]:size-full",
          className
        )}
        {...props}
      />
    )
  }
)
HoverSliderImageWrap.displayName = "HoverSliderImageWrap"

export const HoverSliderImage = React.forwardRef(
  ({ index, imageUrl, children, className, ...props }, ref) => {
    const { activeSlide } = useHoverSliderContext()
    const isActive = activeSlide === index
    return (
      <motion.img
        className={cn("inline-block align-middle", className)}
        transition={{ ease: [0.33, 1, 0.68, 1], duration: 0.3 }}
        variants={clipPathVariants}
        animate={isActive ? "visible" : "hidden"}
        ref={ref}
        {...props}
      />
    )
  }
)
HoverSliderImage.displayName = "HoverSliderImage"
