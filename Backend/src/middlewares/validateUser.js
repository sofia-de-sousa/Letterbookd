import fields from '../constants/userFields.js'

// Expressões regulares
const usernamePattern = /^(?!.*\.\.)[A-Za-z0-9][A-Za-z0-9._-]{1,28}[A-Za-z0-9]$/
const emailLocalCharacters = /^(?!.*\.\.)[A-Za-z0-9._+-]+$/
const emailDomainCharacters = /^(?!.*\.\.)[A-Za-z0-9._-]+$/
const passwordUppercasePattern = /[A-Z]/
const passwordLowercasePattern = /[a-z]/
const passwordNumberPattern = /[0-9]/
const passwordSpecialPattern = /[!@#$%&*?]/

// Função de validação do usuário
function validateUser(req, res, next) {
    // Verifica se o body da requisição não é um objeto, um array ou null
    if (typeof req.body !== "object" || Array.isArray(req.body) || req.body === null) {
        return res.status(400).json({
            "message": "invalid request body"
        })
    }

    const hasAllFields = fields.every(field => field in req.body)

    // Confirma se todas as áreas foram preenchidas e se são strings
    if (!hasAllFields || fields.some(field => typeof req.body[field] !== "string") || fields.some(field => req.body[field].trim().length === 0)) {
        return res.status(400).json({
            "message": "missing required fields"
        })
    }

    const isUsernameValid = usernamePattern.test(req.body.username)    

    // Verifica se o username está de acordo com a expressão regular
    if (!isUsernameValid) {
        return res.status(400).json({
            "message": "username is not valid"
        })
    }
    

    // Verifica se o display name tem mais de 50 caracteres
    if (req.body.display_name.length > 50) {
        return res.status(400).json({
            "message": "display name can not exceed 50 characters"
        })
    }
    
    const emailParts = req.body.email.split("@")

    // Verifica se o email tem menos duas partes antes e depois do @
    if (emailParts.length !== 2) {
        return res.status(400).json({
            "message": "email is not valid"
        })
    }

    const isLocalValid = emailLocalCharacters.test(emailParts[0])
    const domainParts = emailParts[1].split(".")
    const isDomainValid = emailDomainCharacters.test(emailParts[1])
    
    // Verifica varias métricas para garantir que o formato do email está correto
    if (req.body.email.length > 255 || !isLocalValid || emailParts[0].length === 0 || emailParts[0].startsWith(".") || emailParts[0].endsWith(".") || emailParts[1].length === 0  || !isDomainValid || emailParts[1].startsWith(".") || emailParts[1].endsWith(".") || emailParts[1].startsWith("-") || emailParts[1].endsWith("-") ||domainParts.length < 2 || domainParts[domainParts.length - 1].length < 2 || domainParts.some(part => part.length === 0) || domainParts.some(part => part.startsWith("-") || part.endsWith("-"))) {
        return res.status(400).json({
            "message": "email is too long or not valid"
        })
    }

    // Verifica se a senha possue menos de 8 ou mais de 72 caracteres
    if (req.body.password.length < 8 || req.body.password.length > 72) {
        return res.status(400).json({
            "message": "password must contain between 8 and 72 characters"
        })
    }

    const passwordHasUppercase = passwordUppercasePattern.test(req.body.password)
    const passwordHasLowercase = passwordLowercasePattern.test(req.body.password)
    const passwordHasNumber = passwordNumberPattern.test(req.body.password)
    const passwordHasSpecial = passwordSpecialPattern.test(req.body.password)

    // Verifica se a senha segue as exigencias da expressões regulares ou se possue espaço
    if (!passwordHasUppercase || !passwordHasLowercase || !passwordHasNumber || !passwordHasSpecial || req.body.password.includes(" ")) {
        return res.status(400).json({
            "message": "password must contain uppercase, lowercase, number and special character and can not contain spaces"
        })
    }

    // Verifica se o texto do campo da senha e de confirmação de senha são iguais
    if (req.body.password !== req.body.confirmPassword) {
        return res.status(400).json({
            "message": "passwords do not match"
        })
    } 

    next()
}

export default validateUser