export type SocialPlatform = 'facebook' | 'twitter' | 'pinterest' | 'instagram'

export interface SocialLink {
  platform: SocialPlatform
  url: string
}
