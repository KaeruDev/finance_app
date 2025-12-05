import { useState } from 'react';
import { Alert, Box, Button, Typography } from '@mui/material';
import { useRut } from 'react-rut-formatter';
import InfoIcon from '@mui/icons-material/Info';
import PersonIcon from '@mui/icons-material/Person';
import KeyIcon from '@mui/icons-material/Key';
import TextFieldCustom from '../../components/common/TextFieldCustom';
import ZurichSantanderLogo from '../../assets/svg/zurich-santander-logo.svg';
import type { AlertColor } from '@mui/material/Alert';
import {
    formContainer,
    alertContainer,
    alertText,
    buttonContainer,
    linkContainer,
    forgotPasswordLink,
    versionText,
    textFieldBox,
    iconColorMap,
    loginTitle
} from './styles/FormAuth.styles';

const FormAuth = ({ login } : { login: () => void } ) => {
    const { rut, updateRut, isValid: isValidRut } = useRut();
    const [password, setPassword] = useState('');
    const [showAlert, setShowAlert] = useState(false);
    const [loading, setLoading] = useState(false);
    const [focused, setFocused] = useState<Record<string, boolean>>({});

    const getIconColor = (type: AlertColor | undefined): string => iconColorMap[type || 'info'];

    const handleChangeRut = (e: { target: { value: string } }) => {
        updateRut(e.target.value);
    };

    const handleChangePassword = (e: { target: { value: string } }) => {
        setPassword(e.target.value);
    };

    const handleFocus = (fieldName: string) => () => {
        setFocused(prev => ({ ...prev, [fieldName]: true }));
    };

    const handleBlur = (fieldName: string) => () => {
        setFocused(prev => ({ ...prev, [fieldName]: false }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simular procesamiento de login
        setTimeout(() => {
            setLoading(false);
            setShowAlert(true);
        }, 2000);
    };

    const renderRutField = () => {
        const hasErrors = !isValidRut && rut.formatted.length > 0;
        const isValidAndFocused = !hasErrors && focused.rut;

        return (
            <TextFieldCustom
                label="RUT"
                value={rut.formatted}
                onChange={handleChangeRut}
                onFocus={handleFocus('rut')}
                onBlur={handleBlur('rut')}
                error={hasErrors}
                helperText={hasErrors ? "RUT inválido" : "Ej: 12.345.678-9"}
                inputLabelProps={{
                    shrink: !!rut.formatted || focused.rut,
                    style: {
                        paddingLeft: rut.formatted || focused.rut ? '0' : '32px',
                        transition: 'all 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms',
                        fontWeight: rut.formatted || focused.rut ? '600' : '400',
                    },
                }}
                icon={<PersonIcon sx={{ color: isValidAndFocused ? '#3A57F0' : hasErrors ? '#FF3333' : '#080808' }} />}
            />
        );
    };

    const renderPasswordField = () => {
        const hasErrors = password.length > 0 && password.length < 6;

        return (
            <Box sx={textFieldBox}>
                <TextFieldCustom
                    name="password"
                    type="password"
                    label="Contraseña"
                    onFocus={handleFocus('password')}
                    value={password}
                    onChange={handleChangePassword}
                    onBlur={handleBlur('password')}
                    helperText={hasErrors ? "Contraseña muy corta" : ""}
                    error={hasErrors}
                    inputLabelProps={{
                        shrink: !!password || focused.password,
                        style: {
                            paddingLeft: password || focused.password ? '0' : '32px',
                            transition: 'all 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms',
                            fontWeight: password || focused.password ? '600' : '400',
                        },
                    }}
                    icon={<KeyIcon sx={{ color: hasErrors ? '#FF3333' : focused.password ? '#3A57F0' : 'black' }} />}
                />
            </Box>
        );
    };

    const renderAlert = () => {
        if (!showAlert) return null;

        const alertType: AlertColor = 'info';
        
        return (
            <Alert
                icon={<InfoIcon fontSize="inherit" sx={{ color: getIconColor(alertType) }} />}
                severity={alertType}
                sx={alertContainer}
            >
                <Typography
                    sx={alertText}
                    component="div"
                >
                    Por favor, revisa tus credenciales e intenta nuevamente.
                </Typography>
            </Alert>
        );
    };

    const isFormValid = () => {
        return isValidRut && password.length >= 6;
    };

    return (
        <Box sx={formContainer}>
            <Box sx={{ 
                display: 'flex', 
                justifyContent: 'center', 
                mb: 3 
            }}>
                <img 
                    src={ZurichSantanderLogo} 
                    alt="Zurich Santander" 
                    style={{ 
                        height: '48px',
                        marginBottom: '16px'
                    }} 
                />
            </Box>
            <Box sx={{ mb: 3 }}>
                <Typography 
                    variant="h6" 
                    component="h1" 
                    sx={loginTitle}
                >
                    Iniciar sesión
                </Typography>
            </Box>
            <form onSubmit={handleSubmit}>
                {renderAlert()}
                
                {renderRutField()}
                {renderPasswordField()}
                
                <Typography sx={linkContainer}>
                    <span
                        style={forgotPasswordLink}
                        onClick={() => setShowAlert(true)}
                        role="button"
                    >
                        ¿Olvidaste tu contraseña?
                    </span>
                </Typography>
                
                <Box sx={buttonContainer}>
                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        disabled={!isFormValid() || loading}
                        sx={{ textTransform: 'none' }}
                        onClick={() => login()}
                    >
                        {loading ? 'Verificando...' : 'Iniciar Sesión'}
                    </Button>
                </Box>
            </form>
            
            <Typography sx={versionText}>
                Alpha v0.0.1
            </Typography>
        </Box>
    );
};

export default FormAuth;
