export interface GitHubSnapshot {
  available: boolean
  username: string
  publicRepos: number
  totalStars: number
  followers: number
  memberSince: string
  fetchedAt: string
}

interface GitHubUserResponse {
  public_repos?: number
  followers?: number
  created_at?: string
}

interface GitHubRepoResponse {
  stargazers_count?: number
  fork?: boolean
}

export async function getGitHubSnapshot(username = 'amayukf'): Promise<GitHubSnapshot> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 3000)

  try {
    const headers: HeadersInit = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'amayukf-portfolio',
    }

    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        headers,
        signal: controller.signal,
        next: { revalidate: 86400 },
      }),
      fetch(`https://api.github.com/users/${username}/repos?per_page=100&type=owner`, {
        headers,
        signal: controller.signal,
        next: { revalidate: 86400 },
      }),
    ])

    if (!userRes.ok || !reposRes.ok) {
      return {
        available: false,
        username,
        publicRepos: 0,
        totalStars: 0,
        followers: 0,
        memberSince: 'July 2023',
        fetchedAt: '',
      }
    }

    const user = (await userRes.json()) as GitHubUserResponse
    const repos = (await reposRes.json()) as GitHubRepoResponse[]

    const totalStars = Array.isArray(repos)
      ? repos.reduce((sum, repo) => sum + (repo.stargazers_count ?? 0), 0)
      : 0

    const createdDate = user.created_at ? new Date(user.created_at) : null
    const memberSince =
      createdDate && !Number.isNaN(createdDate.getTime())
        ? createdDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
        : 'July 2023'

    return {
      available: true,
      username,
      publicRepos: user.public_repos ?? 0,
      totalStars,
      followers: user.followers ?? 0,
      memberSince,
      fetchedAt: new Date().toISOString().slice(0, 10),
    }
  } catch {
    return {
      available: false,
      username,
      publicRepos: 0,
      totalStars: 0,
      followers: 0,
      memberSince: 'July 2023',
      fetchedAt: '',
    }
  } finally {
    clearTimeout(timer)
  }
}
